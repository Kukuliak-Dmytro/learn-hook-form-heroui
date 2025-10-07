import { z } from "zod";

export const createValidationSchemas = (t: (key: string) => string) => {
    const registerSchema = z.object({
        name: z.string().min(2, t('nameMinLength')),
        email: z.string().email(t('email')),
        password: z.string().min(6, t('passwordMinLength')),
        confirmPassword: z.string(),
    }).refine((data) => data.password === data.confirmPassword, {
        message: t('passwordMismatch'),
        path: ["confirmPassword"],
    });

    const loginSchema = z.object({
        email: z.string().email(t('email')),
        password: z.string().min(6, t('passwordMinLength')),
    });

    const profileSchema = z.object({
        firstName: z.string()
            .min(4, t('firstNameMinLength'))
            .max(255, t('firstNameMaxLength')),
        lastName: z.string().optional(),
        email: z.string().email(t('email')),
        address: z.string().optional(),
        bio: z.string().optional(),
    });

    return {
        registerSchema,
        loginSchema,
        profileSchema,
    };
};

// Define types based on the schema structure
export type IRegisterFormData = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
};

export type ILoginFormData = {
    email: string;
    password: string;
};

export type IProfileFormData = {
    firstName: string;
    lastName?: string;
    email: string;
    address?: string;
    bio?: string;
};
