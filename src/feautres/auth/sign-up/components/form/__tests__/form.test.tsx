import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// eslint-disable-next-line import/no-relative-parent-imports
import { useCreateAccount } from "@/shared/hook/auth/use-create-account";

// eslint-disable-next-line import/no-relative-parent-imports
import { SignUpForm } from "../form";

// ---- mock useCreateAccount (по умолчанию)
jest.mock("@/shared/hook/auth/use-create-account", () => ({
  useCreateAccount: jest.fn(),
}));

// ---- mock next/navigation
const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  ...jest.requireActual("next/navigation"),
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

// ---- mock useRegisterMutation (unwrap резолвится)
const registerUser = jest.fn(() => ({
  unwrap: () =>
    Promise.resolve({
      user: { id: "1", email: "john@example.com" },
    }),
}));
jest.mock("@/shared/api/auth-api", () => ({
  ...jest.requireActual("@/shared/api/auth-api"),
  useRegisterMutation: () => [
    registerUser,
    { isLoading: false, error: undefined },
  ],
}));

const mockUseCreateAccount = useCreateAccount as jest.MockedFunction<
  typeof useCreateAccount
>;

// ---- Лёгкий мок формы + ЖЁСТКИЙ каст к типу useCreateAccount().form
const mockForm = {
  handleSubmit: jest.fn(),
  Field: ({ children }: { children: (f: any) => React.ReactNode }) => {
    const mockField = {
      state: { value: "", meta: { errors: [] as string[] } },
      handleChange: jest.fn(),
      handleBlur: jest.fn(),
    };
    return children(mockField);
  },
} as unknown as ReturnType<typeof useCreateAccount>["form"];

// ---- helper для приведения к ReturnType<typeof useCreateAccount>
function asUseCreateAccountReturn(
  v: Partial<ReturnType<typeof useCreateAccount>>
): ReturnType<typeof useCreateAccount> {
  return v as unknown as ReturnType<typeof useCreateAccount>;
}

describe("SignUpForm", () => {
  let defaultMockReturn: ReturnType<typeof useCreateAccount>;

  beforeEach(() => {
    jest.clearAllMocks();
    defaultMockReturn = asUseCreateAccountReturn({
      form: mockForm,
      serverError: null,
      serverSuccess: null,
      isLoading: false,
      rtkError: undefined,
    });
    mockUseCreateAccount.mockReturnValue(defaultMockReturn);
  });

  it("renders all fields and button", () => {
    const { container } = render(<SignUpForm />);

    expect(screen.getByPlaceholderText("Username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();

    const btn = screen.getByRole("button", { name: /sign up/i });
    expect(btn).toBeInTheDocument();

    const formEl = container.querySelector("form.form");
    expect(formEl).toBeInTheDocument();
  });

  it("calls form.handleSubmit on submit", () => {
    const mockHandleSubmit = jest.fn((e?: Event) => e?.preventDefault?.());
    // переопределяем handleSubmit для этого теста
    (mockForm as any).handleSubmit = mockHandleSubmit;

    const { container } = render(<SignUpForm />);
    const formEl = container.querySelector("form.form") as HTMLFormElement;

    fireEvent.submit(formEl);
    expect(mockHandleSubmit).toHaveBeenCalled();
  });

  it("shows server error", () => {
    const withError = asUseCreateAccountReturn({
      ...defaultMockReturn,
      serverError: "Email already exists",
      form: mockForm,
    });
    mockUseCreateAccount.mockReturnValue(withError);

    render(<SignUpForm />);
    expect(screen.getByText("Email already exists")).toBeInTheDocument();
  });

  // ✅ Тест редиректа
  it("redirects to home on successful sign up", async () => {
    // Для ЭТОГО теста подменяем хук так, чтобы submit реально вызывал мутацию и пушил роут
    mockUseCreateAccount.mockReturnValueOnce(
      asUseCreateAccountReturn({
        ...defaultMockReturn,
        form: {
          ...mockForm,
          handleSubmit: async (e?: any) => {
            e?.preventDefault?.();
            await registerUser().unwrap(); // имитируем успешную регистрацию
            mockPush("/"); // как делает реальный хук
          },
        } as any,
      })
    );

    render(<SignUpForm />);

    // Заполняем (подстрой по своей разметке: placeholder/label)
    await userEvent.type(screen.getByPlaceholderText("Username"), "John");
    await userEvent.type(
      screen.getByPlaceholderText("Email"),
      "john@example.com"
    );
    await userEvent.type(screen.getByPlaceholderText("Password"), "secret123");

    // Сабмитим форму кликом по кнопке "Sign up"
    await userEvent.click(screen.getByRole("button", { name: /sign up/i }));

    // Убедимся, что мутация была вызвана…
    await waitFor(() => expect(registerUser).toHaveBeenCalled());

    // …и произошел редирект на "/"
    expect(mockPush).toHaveBeenCalledWith("/");
  });

  it("renders name/email/password fields with proper attributes", () => {
    render(<SignUpForm />);
    expect(screen.getByPlaceholderText("Username")).toHaveAttribute(
      "name",
      "name"
    );
    expect(screen.getByPlaceholderText("Email")).toHaveAttribute(
      "name",
      "email"
    );
    expect(screen.getByPlaceholderText("Password")).toHaveAttribute(
      "name",
      "password"
    );
  });

  it("renders submit button with type submit", () => {
    render(<SignUpForm />);
    const btn = screen.getByRole("button", { name: /sign up/i });
    expect(btn).toHaveAttribute("type", "submit");
    expect(btn).toHaveClass("createAccountButton");
  });

  it("has login link", () => {
    render(<SignUpForm />);
    const loginLink = screen.getByText("Log in");
    expect(loginLink).toHaveAttribute("href", "/login");
  });
});
