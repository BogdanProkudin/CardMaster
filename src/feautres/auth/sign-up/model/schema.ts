// eslint-disable-next-line import/no-relative-parent-imports
import { z } from "@/shared/lib/zod";

export const signUpSchema = z.object({
  name: z.string().min(2, "Минимум 2 символа"),
  email: z.string().email("Некорректный email"),
  password: z.string().min(6, "Минимум 6 символов"),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
