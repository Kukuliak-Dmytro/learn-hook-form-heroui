import { z } from "zod";

// Profile form schema
export const profileSchema = z.object({
    firstName: z.string().min(4).max(255),
    lastName: z.string().optional(),
    email: z.string().email(),
    address: z.string().optional(),
    bio: z.string().optional(),
});

// Supabase profile table schema
export const profileTableSchema = z.object({
    id: z.string(),
    first_name: z.string(),
    last_name: z.string().nullable(),
    email: z.string(),
    address: z.string().nullable(),
    bio: z.string().nullable(),
    avatar_url: z.string().nullable(),
    created_at: z.string(),
    updated_at: z.string(),
});

// Infer types from schemas
export type IProfileFormData = z.infer<typeof profileSchema>;
export type IProfile = z.infer<typeof profileTableSchema>;
