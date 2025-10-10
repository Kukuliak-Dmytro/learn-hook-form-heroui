import { profileFormSchema, Profile } from "@/shared/lib/db/schema";
import { z } from "zod";

// Use the Zod schema generated from Drizzle
export const profileSchema = profileFormSchema;

// Form type inferred from the schema
export type ProfileFormData = z.infer<typeof profileSchema>;

// Re-export the single Profile type
export type IProfile = Profile;
