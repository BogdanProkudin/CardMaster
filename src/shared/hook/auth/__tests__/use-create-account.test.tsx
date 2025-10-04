// use-create-account.test.ts
import { act, renderHook, waitFor } from "@testing-library/react";

// eslint-disable-next-line import/no-relative-parent-imports
import { useCreateAccount } from "../use-create-account";

// ---- mock next/navigation (router.push)
const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  // оставляем остальной модуль как есть
  ...jest.requireActual("next/navigation"),
  useRouter: () => ({ push: mockPush }),
}));

// ---- mock RTK Query useRegisterMutation
const triggerRegister = jest.fn();
// по умолчанию — успешный unwrap
const successUnwrap = () => ({
  unwrap: () =>
    Promise.resolve({ user: { id: "1", email: "john@example.com" } }),
});

jest.mock("@/shared/api/auth-api", () => ({
  ...jest.requireActual("@/shared/api/auth-api"),
  useRegisterMutation: () => [
    triggerRegister,
    { isLoading: false, error: undefined },
  ],
}));

describe("useCreateAccount (RTK Query)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // дефолтная реализация: успешная регистрация
    triggerRegister.mockImplementation(successUnwrap);
  });

  it("инициализируется с дефолтным состоянием", () => {
    const { result } = renderHook(() => useCreateAccount());
    expect(result.current.serverError).toBeNull();
    expect(result.current.serverSuccess).toBeNull(); // хук его не выставляет сейчас — просто null
    expect(result.current.form).toBeDefined();
    expect(result.current.form.state.values).toEqual({
      name: "",
      email: "",
      password: "",
    });
  });

  it("успех: вызывает мутацию и редиректит на '/'", async () => {
    const { result } = renderHook(() => useCreateAccount());

    // заполняем форму
    act(() => {
      result.current.form.setFieldValue("name", "John Doe");
      result.current.form.setFieldValue("email", "john@example.com");
      result.current.form.setFieldValue("password", "password123");
    });

    // сабмит
    await act(async () => {
      await result.current.form.handleSubmit();
    });

    // мутация вызвана с переданными данными
    expect(triggerRegister).toHaveBeenCalledWith({
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
    });

    // редирект выполнен
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/");
    });

    // ошибок нет
    expect(result.current.serverError).toBeNull();
  });

  it("валидация: не сабмитит, если поля пустые", async () => {
    const { result } = renderHook(() => useCreateAccount());

    await act(async () => {
      await result.current.form.handleSubmit();
    });

    expect(triggerRegister).not.toHaveBeenCalled();
    expect(result.current.serverError).toBe("Заполните все поля");
  });

  it("ошибка: сохраняет serverError, не пушит роут", async () => {
    // для этого кейса переопределим unwrap на reject
    triggerRegister.mockImplementationOnce(() => ({
      unwrap: () => Promise.reject({ message: "Email already in use" }),
    }));

    const { result } = renderHook(() => useCreateAccount());

    act(() => {
      result.current.form.setFieldValue("name", "John Doe");
      result.current.form.setFieldValue("email", "john@example.com");
      result.current.form.setFieldValue("password", "password123");
    });

    await act(async () => {
      await result.current.form.handleSubmit();
    });

    await waitFor(() => {
      expect(result.current.serverError).toBe("Email already in use");
    });
    expect(mockPush).not.toHaveBeenCalled();
  });
  it("ошибка по name: показывает 'Username already in use', не редиректит", async () => {
    // mock: бэкенд вернул, что username занят
    triggerRegister.mockImplementationOnce(() => ({
      unwrap: () => Promise.reject({ message: "Username already in use" }),
    }));

    const { result } = renderHook(() => useCreateAccount());

    act(() => {
      result.current.form.setFieldValue("name", "John Doe");
      result.current.form.setFieldValue("email", "john@example.com");
      result.current.form.setFieldValue("password", "password123");
    });

    await act(async () => {
      await result.current.form.handleSubmit();
    });

    // показали текст ошибки из message
    await waitFor(() =>
      expect(result.current.serverError).toBe("Username already in use")
    );

    // редиректа не было
    expect(mockPush).not.toHaveBeenCalled();

    // мутация получила правильные данные (включая name)
    expect(triggerRegister).toHaveBeenCalledWith({
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
    });

    // поле name не сбросилось после ошибки
    expect(result.current.form.state.values.name).toBe("John Doe");
  });
});
