import { z } from "zod";

// Zod schemas for form validation
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

// Infer types from schemas
export type ILoginFormData = z.infer<typeof loginSchema>;
export type IRegisterFormData = z.infer<typeof registerSchema>;

// Auth service response types
export interface IAuthResponse {
    data: unknown;
    error: unknown;
}
