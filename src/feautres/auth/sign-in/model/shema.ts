// eslint-disable-next-line import/no-relative-parent-imports
import { z } from "@/shared/lib/zod";

export const signInSchema = z.object({
  email: z.string().email("Некорректный email"),
  password: z.string().min(6, "Минимум 6 символов"),
});

export type SignInInput = z.infer<typeof signInSchema>;
