/* eslint-disable import/no-relative-parent-imports */
"use client";

import { useMemo } from "react";
import Link from "next/link";
import cn from "classnames";

import styles from "./form.module.scss";

import { useLoginForm } from "@/shared/hook/auth/use-login-form";
import { Input } from "@/shared/ui/input";
import { getFieldErrorFromApi } from "@/shared/utils/get-field-error-from-api";

import { signInSchema } from "../../model/shema";

export function SignInForm() {
  const { form, serverError, isLoading } = useLoginForm();

  const fieldErrors = useMemo(
    () => getFieldErrorFromApi(serverError),
    [serverError]
  );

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
          name="email"
          validators={{
            onBlur: signInSchema.shape.email,
            onSubmit: signInSchema.shape.email,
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
            onBlur: signInSchema.shape.password,
            onSubmit: signInSchema.shape.password,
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
          {isLoading ? "Sending..." : "Sign In"}
        </button>
      </div>
      <div className={styles.bottomContent}>
        <span className={styles.redirectText}>New around here?</span>
        <Link className={styles.redirectLink} href={"/sign-up"}>
          Create account
        </Link>
      </div>
    </form>
  );
}
