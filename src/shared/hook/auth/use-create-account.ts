import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "@tanstack/react-form";

// eslint-disable-next-line import/no-relative-parent-imports
import { useRegisterMutation } from "@/shared/api/auth-api";
// eslint-disable-next-line import/no-relative-parent-imports
import { CommonErrorType } from "@/shared/api/contracts/common";

export const useCreateAccount = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const [registerUser, { isLoading, error: rtkError }] = useRegisterMutation();
  console.log("CREATE ACC");

  const form = useForm({
    defaultValues: { name: "", email: "", password: "" },
    onSubmit: async ({ value }) => {
      setServerError(null);
      setServerSuccess(null);

      if (!value.name || !value.email || !value.password) {
        setServerError("Заполните все поля");
        return;
      }

      try {
        await registerUser(value).unwrap();
        console.log("seatch params", searchParams);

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
    searchParams,
  };
};
