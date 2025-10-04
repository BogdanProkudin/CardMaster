import { useState } from "react";
import { useForm } from "@tanstack/react-form";

// eslint-disable-next-line import/no-relative-parent-imports
import { useLoginMutation } from "@/shared/api/auth-api";
// eslint-disable-next-line import/no-relative-parent-imports
import { CommonErrorType } from "@/shared/api/contracts/common";

export const useLoginForm = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);

  const [loginUser, { isLoading, error: rtkError }] = useLoginMutation();

  const form = useForm({
    defaultValues: { email: "", password: "" },
    onSubmit: async ({ value }) => {
      setServerError(null);
      setServerSuccess(null);

      if (!value.email || !value.password) {
        setServerError("Заполните все поля");
        return;
      }

      try {
        await loginUser(value).unwrap();

        window.location.reload();
      } catch (e: unknown) {
        const knownError = e as CommonErrorType;

        setServerError(knownError.message ?? "Ошибка отправки");
      }
    },
  });

  return {
    form,
    serverError,
    serverSuccess,
    isLoading,
    rtkError,
  };
};
