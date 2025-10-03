import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export const loginSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

export const profileSchema = z.object({
    firstName: z.string().min(4, "First name must be at least 4 characters").max(255, "First name must be less than 255 characters"),
    lastName: z.string().optional(),
    email: z.string().email("Please enter a valid email address"),
    address: z.string().optional(),
    bio: z.string().optional(),
});

export type IRegisterFormData = z.infer<typeof registerSchema>;
export type ILoginFormData = z.infer<typeof loginSchema>;
export type IProfileFormData = z.infer<typeof profileSchema>;
