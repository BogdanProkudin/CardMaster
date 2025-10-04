"use client";

import { forwardRef } from "react";
import {
  FormValidateOrFn,
  UnwrapFieldValidateOrFn,
  UnwrapOneLevelOfArray,
} from "@tanstack/react-form";
import cn from "classnames";
import { ZodString } from "zod";

import styles from "./input.module.scss";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
  errorFieldName: string;
  hint?: UnwrapOneLevelOfArray<
    UnwrapFieldValidateOrFn<
      "name",
      ZodString,
      | FormValidateOrFn<{ name: string; email: string; password: string }>
      | undefined
    >
  >;
};

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { className, invalid, hint, errorFieldName, ...props },
  ref
) {
  const inputClassName = cn(
    styles.input,
    (errorFieldName === props.name && styles.inputError) ||
      (errorFieldName === "*" && styles.inputError) ||
      (invalid && styles.inputError),
    className
  );

  return (
    <div className={styles.inputContainer}>
      <input ref={ref} className={inputClassName} {...props} />
      {invalid && hint?.message ? (
        <span className={styles.errorMessage}>{hint.message}</span>
      ) : null}
    </div>
  );
});
