import { z } from "zod";
import { trackEvent, clearUser, endSession } from "@/shared/lib/mixpanelCLient";
import { authAPI } from "@/entities/api/auth";
import { PROFILE_MANAGEMENT_CONSTANTS } from "./profile-management.constant";
import { ProfileFormData, ProfileFormErrors, ProfileUpdateResult } from "./profile-management.interface";
import { Profile } from "@/shared/lib/db/schema";

// Error translation service for profile management
const translateError = (error: { message: string }): string => {
    const errorMap: Record<string, string> = {
        'Profile not found': 'Profile not found',
        'Unauthorized': 'You must be logged in to update your profile',
        'Validation failed': 'Please check your input and try again',
    };

    return errorMap[error.message] || error.message;
};

// Validation schema factory
export const createProfileValidationSchema = (t: (key: string) => string) => {
    return z.object({
        firstName: z.string()
            .min(PROFILE_MANAGEMENT_CONSTANTS.FORM_VALIDATION.MIN_FIRST_NAME_LENGTH, t('firstNameMinLength'))
            .max(PROFILE_MANAGEMENT_CONSTANTS.FORM_VALIDATION.MAX_FIRST_NAME_LENGTH, t('firstNameMaxLength')),
        lastName: z.string()
            .max(PROFILE_MANAGEMENT_CONSTANTS.FORM_VALIDATION.MAX_LAST_NAME_LENGTH, t('lastNameMaxLength'))
            .optional()
            .or(z.literal('')),
        email: z.string().email(t('email')),
    });
};

// Profile management business logic service
export class ProfileManagementService {
    static async handleProfileUpdate(
        data: ProfileFormData,
        initialData: Profile,
        setError: (field: keyof ProfileFormErrors, error: { message: string }) => void
    ): Promise<ProfileUpdateResult> {
        // Track profile update attempt
        trackEvent(PROFILE_MANAGEMENT_CONSTANTS.MIXPANEL_EVENTS.PROFILE_UPDATE_ATTEMPT, {
            email: initialData.email,
            timestamp: new Date().toISOString(),
            update_method: 'form'
        });

        try {
            // TODO: Implement profile update API call
            // const result = await profileAPI.updateProfile(data);

            // For now, simulate success
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Track successful profile update
            const updatedFields = Object.keys(data).filter(key =>
                data[key as keyof ProfileFormData] !== initialData[key as keyof Profile]
            );

            trackEvent(PROFILE_MANAGEMENT_CONSTANTS.MIXPANEL_EVENTS.PROFILE_UPDATED, {
                email: initialData.email,
                updated_fields: updatedFields,
                timestamp: new Date().toISOString(),
                update_method: 'form'
            });

            return { success: true };
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';

            // Track profile update failure
            trackEvent(PROFILE_MANAGEMENT_CONSTANTS.MIXPANEL_EVENTS.PROFILE_UPDATE_FAILED, {
                email: initialData.email,
                error_message: errorMessage,
                timestamp: new Date().toISOString()
            });

            setError('root', { message: translateError({ message: errorMessage }) });
            return { success: false, error: errorMessage };
        }
    }

    static async handleLogout(profile: Profile): Promise<void> {
        // Track logout event
        trackEvent(PROFILE_MANAGEMENT_CONSTANTS.MIXPANEL_EVENTS.USER_LOGOUT, {
            email: profile.email,
            timestamp: new Date().toISOString(),
            logout_method: 'manual'
        });

        // End session and clear user identification in Mixpanel
        endSession();
        clearUser();

        await authAPI.signOut();
    }
}
