// eslint-disable-next-line import/no-relative-parent-imports
import { createSocketIOSvc } from "@/shared/services/ws-service";

import { AppIO } from "./socket-protocol";

export const sio = createSocketIOSvc<AppIO>({
  url: process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000",
  token: undefined, // можно подставить сразу

  defaultTimeoutMs: 8000,
});
