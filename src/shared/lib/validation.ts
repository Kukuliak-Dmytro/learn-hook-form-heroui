import { z } from "zod";
import { loginSchema as baseLoginSchema, registerSchema as baseRegisterSchema } from "@/entities/models/auth.model";
import { profileSchema as baseProfileSchema } from "@/entities/models/profile.model";

export const createValidationSchemas = (t: (key: string) => string) => {
    const registerSchema = baseRegisterSchema.safeExtend({
        name: z.string().min(2, t('nameMinLength')),
        email: z.string().email(t('email')),
        password: z.string().min(6, t('passwordMinLength')),
    }).refine((data) => data.password === data.confirmPassword, {
        message: t('passwordMismatch'),
        path: ["confirmPassword"],
    });

    const loginSchema = baseLoginSchema.extend({
        email: z.string().email(t('email')),
        password: z.string().min(6, t('passwordMinLength')),
    });

    const profileSchema = baseProfileSchema.extend({
        firstName: z.string()
            .min(4, t('firstNameMinLength'))
            .max(255, t('firstNameMaxLength')),
        email: z.string().email(t('email')),
    });

    return {
        registerSchema,
        loginSchema,
        profileSchema,
    };
};

