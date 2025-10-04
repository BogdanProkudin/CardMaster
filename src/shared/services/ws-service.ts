// createSocketIOSvc.ts
import { io, Socket } from "socket.io-client";

/** Контракт протокола: stream и rpc-секции */
export type IOShape = {
  stream: Record<string, unknown>;
  rpc: Record<string, { req: unknown; res: unknown }>;
};

export type Unsubscribe = () => void;
type Status = "connecting" | "open" | "closed";
type Timer = ReturnType<typeof setTimeout>;

/**
 * Фабрика сервисов поверх socket.io-client
 * E — ваш протокол (см. пример ниже)
 */
export function createSocketIOSvc<E extends IOShape>(opts: {
  url: string;
  /** начальный токен (опц.) */
  token?: string;
  /** максимум ожидания ack (мс) по умолчанию */
  defaultTimeoutMs?: number;
}) {
  let socket: Socket | null = null;
  let started = false;
  let token = opts.token;
  const defaultTimeout = opts.defaultTimeoutMs ?? 8000;

  const statusListeners = new Set<(s: Status) => void>();
  const notify = (s: Status) => statusListeners.forEach((fn) => fn(s));

  // ——— инициализация клиента ———
  const ensure = () => {
    if (socket) return socket;
    console.log("URL IS", opts.url);

    socket = io(opts.url, {
      autoConnect: false, // коннектим вручную через start()
      transports: ["websocket"], // чистый WS без поллинга (по желанию)
      withCredentials: true,
      auth: (cb) => cb(token ? { token } : {}),
    });

    // статусные события
    socket.on("connect", () => notify("open"));
    socket.on("disconnect", () => notify("closed"));
    socket.on("reconnect_attempt", () => notify("connecting"));
    socket.on("connect_error", () => notify("closed"));

    return socket;
  };

  // ——— публичный API ———

  /** Запуск соединения один раз на всё приложение */
  function start() {
    if (started) return;
    started = true;
    const s = ensure();
    notify("connecting");
    s.connect();
  }

  /** Полная остановка (обычно на logout) */
  function stop() {
    started = false;
    if (!socket) return;
    socket.removeAllListeners();
    try {
      socket.disconnect();
    } catch (err) {
      console.log("error while stopping socket", err);
    }
    socket = null;
    notify("closed");
  }

  /** Обновить токен и мягко реконнектиться */
  function setToken(next?: string) {
    token = next;
    const s = ensure();
    // socket.io-client перечитает auth при новом connect()
    if (s.connected) {
      s.disconnect();
      notify("connecting");
      s.connect();
    }
  }

  /** STREAM: подписка на событие сервера */
  function subscribe<K extends keyof E["stream"] & string>(
    event: K,
    handler: (payload: E["stream"][K]) => void
  ): Unsubscribe {
    const s = ensure();
    // снимаем на всякий случай прежний — чтобы не плодить дубли
    s.off(event as string, handler);
    s.on(event as string, handler);
    return () => s.off(event as string, handler);
  }

  /** STREAM: отправка события без ожидания ack (если нужно) */
  function send<K extends keyof E["stream"] & string>(
    event: K,
    payload: E["stream"][K]
  ) {
    const s = ensure();
    if (!s.connected && started) s.connect();
    s.emit(event as string, payload);
  }

  /** RPC: emit + ack, с таймаутом */
  function request<K extends keyof E["rpc"] & string>(
    event: K,
    payload: E["rpc"][K]["req"],
    timeoutMs = defaultTimeout
  ): Promise<E["rpc"][K]["res"]> {
    const s = ensure();
    if (!s.connected && started) s.connect();

    return new Promise<E["rpc"][K]["res"]>((resolve, reject) => {
      const timer: Timer = setTimeout(() => {
        reject(new Error("Socket.IO ack timeout"));
      }, timeoutMs);

      s.emit(event as string, payload, (ack: unknown) => {
        clearTimeout(timer);
        // ожидаем унифицированный ack от сервера: { ok: boolean, data?: T, error?: string }
        // если у вас другой формат — подгоните парсинг ниже
        const a = ack as { ok?: boolean; data?: unknown; error?: string };
        if (a && typeof a === "object" && "ok" in a) {
          if (a.ok) resolve(a.data as E["rpc"][K]["res"]);
          else reject(new Error(a.error || "Socket.IO error"));
        } else {
          // или принимаем "сырые" данные без ok
          resolve(ack as E["rpc"][K]["res"]);
        }
      });
    });
  }

  /** статус соединения */
  function onStatus(handler: (s: Status) => void): Unsubscribe {
    statusListeners.add(handler);
    return () => statusListeners.delete(handler);
  }

  function isConnected() {
    return !!socket?.connected;
  }

  return {
    start,
    stop,
    setToken,
    subscribe,
    send,
    request,
    onStatus,
    isConnected,
  };
}
