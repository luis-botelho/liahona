import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Informe seu nome completo"),
    email: z.email("E-mail inválido"),
    password: z
      .string()
      .min(8, "A senha deve possuir no mínimo 8 caracteres")
      .max(72, "A senha é muito longa")
      .regex(/[A-Za-z]/, "Use pelo menos uma letra")
      .regex(/\d/, "Use pelo menos um número"),
    confirmPassword: z.string(),
    role: z.enum(["WORKER", "RECRUITER"], {
      error: "Escolha o que você quer fazer no LIA",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "As senhas não coincidem",
  });

export type RegisterSchema = z.infer<typeof registerSchema>;
