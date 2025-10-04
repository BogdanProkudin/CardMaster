/* eslint-disable import/no-relative-parent-imports */
"use client";

import { useMemo } from "react";
import Link from "next/link";
import cn from "classnames";

import styles from "./form.module.scss";

import { useCreateAccount } from "@/shared/hook/auth/use-create-account";
import { Input } from "@/shared/ui/input";
import { getFieldErrorFromApi } from "@/shared/utils/get-field-error-from-api";

import { signUpSchema } from "../../model/schema";

export function SignUpForm() {
  const { form, serverError, isLoading, searchParams } = useCreateAccount();

  const fieldErrors = useMemo(
    () => getFieldErrorFromApi(serverError),
    [serverError]
  );

  console.log("SEATCH", searchParams.get("next"));

  const createAccountButtonClassName = cn(styles.createAccountButton, {
    [styles.loading]: isLoading,
  });

  return (
    <form
      role="form"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className={styles.form}
    >
      <div className={styles.inputRow}>
        <form.Field
          name="name"
          validators={{
            onBlur: signUpSchema.shape.name,
            onSubmit: signUpSchema.shape.name,
          }}
          children={(field) => (
            <Input
              name="name"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              placeholder="Username"
              invalid={!!field.state.meta.errors.length}
              errorFieldName={fieldErrors}
              hint={field.state.meta.errors[0]}
            />
          )}
        />
        <form.Field
          name="email"
          validators={{
            onBlur: signUpSchema.shape.email,
            onSubmit: signUpSchema.shape.email,
          }}
          children={(field) => (
            <Input
              name="email"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              placeholder="Email"
              invalid={!!field.state.meta.errors.length}
              errorFieldName={fieldErrors}
              hint={field.state.meta.errors[0]}
            />
          )}
        />
        <form.Field
          name="password"
          validators={{
            onBlur: signUpSchema.shape.password,
            onSubmit: signUpSchema.shape.password,
          }}
          children={(field) => (
            <Input
              name="password"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              placeholder="Password"
              errorFieldName={fieldErrors}
              invalid={!!field.state.meta.errors.length}
              hint={field.state.meta.errors[0]}
            />
          )}
        />
        {serverError && (
          <span className={styles.errorMessage}>{serverError}</span>
        )}
      </div>

      <div className={styles.buttonContainer}>
        <button
          disabled={isLoading}
          type="submit"
          className={createAccountButtonClassName}
        >
          {isLoading ? "Creating..." : "Sign Up"}
        </button>
      </div>
      <div className={styles.bottomContent}>
        <span className={styles.redirectText}>Been here before?</span>
        <Link className={styles.redirectLink} href={"/sign-in"}>
          Log in
        </Link>
      </div>
    </form>
  );
}
