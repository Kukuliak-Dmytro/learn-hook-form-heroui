// Profile management module local types and interfaces
import { Profile } from "@/shared/lib/db/schema";

export interface ProfileFormData {
    firstName: string;
    lastName?: string;
    email: string;
}

export interface ProfileFormErrors {
    firstName?: { message?: string };
    lastName?: { message?: string };
    email?: { message?: string };
    root?: { message?: string };
}

export interface ProfileManagementModuleProps {
    initialData?: Profile;
}

export interface ProfileUpdateResult {
    success: boolean;
    error?: string;
}
