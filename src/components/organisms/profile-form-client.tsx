"use client";
import { useState } from "react";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from 'next-intl';
import { trackEvent, clearUser, endSession } from "@/lib/mixpanelCLient";
import { authService } from "@/services/auth";
import { useRouter } from "@/i18n/navigation";
import { profileSchema, ProfileFormData } from "@/types";
import { useErrorTranslator } from "@/utils/errorTranslator";
import { Profile } from "@/db/schema";


/**
 * Client-side profile form component
 * 
 * WHY THIS IS A CLIENT COMPONENT:
 * - Handles form state and user interactions
 * - Uses react-hook-form for form management
 * - Makes API calls on form submission
 * - Provides real-time validation feedback
 * 
 * ARCHITECTURAL PATTERN:
 * This follows the "Server for data, Client for interactions" pattern:
 * - Receives pre-loaded data from server component
 * - Handles all user interactions (typing, clicking, submitting)
 * - Makes client-side API calls for updates
 * - Provides immediate feedback to users
 * 
 * STREAMING BENEFIT:
 * Since initial data comes from server, this component:
 * 1. Renders immediately with pre-loaded data
 * 2. No loading states needed for initial render
 * 3. Only shows loading during form submissions
 * 4. Provides seamless user experience
 */

export const ProfileFormClient = ({ initialData }: { initialData: Profile }) => {
    // Form state management
    const [isEditing, setIsEditing] = useState(false);
    const router = useRouter();
    const t = useTranslations('auth.profile');
    const { translateError } = useErrorTranslator();

    // React Hook Form setup with pre-loaded data
    // WHY DEFAULT VALUES: Pre-populate form with server data
    // This eliminates the need for loading states on initial render
    const { register, handleSubmit, formState: { errors }, setError } = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            firstName: initialData.firstName || '',
            lastName: initialData.lastName || '',
            email: initialData.email || '',
        }
    });

    /**
     * Handles form submission for profile updates
     * 
     * WHY CLIENT-SIDE SUBMISSION:
     * - Form interactions require client-side state management
     * - Need to provide immediate feedback to user
     * - Enables optimistic updates and error handling
     * - Works with react-hook-form validation
     */
    const handleFormSubmit: SubmitHandler<ProfileFormData> = async (data) => {
        // Track profile update attempt
        trackEvent('Profile Update Attempt', {
            email: initialData.email,
            timestamp: new Date().toISOString(),
            update_method: 'form'
        });

        try {
            // TODO: Implement profile update service
            // await profileClientService.updateProfile(data);

            // Track successful profile update
            const updatedFields = Object.keys(data).filter(key =>
                data[key as keyof ProfileFormData] !== initialData[key as keyof Profile]
            );

            trackEvent('Profile Updated', {
                email: initialData.email,
                updated_fields: updatedFields,
                timestamp: new Date().toISOString(),
                update_method: 'form'
            });

            setIsEditing(false); // Exit edit mode on success
        } catch (error) {
            // Track profile update failure
            trackEvent('Profile Update Failed', {
                email: initialData.email,
                error_message: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString()
            });

            setError('root', { message: translateError(error as { message: string }) });
        }
    };

    // UI state handlers
    const handleEdit = () => setIsEditing(true);

    /**
     * Handles user logout
     * 
     * WHY CLIENT-SIDE:
     * - User interaction requires client-side handling
     * - Need to clear client-side auth state
     * - Redirect happens after logout completes
     */
    const handleLogout = async () => {
        // Track logout event
        trackEvent('User Logout', {
            email: initialData.email,
            timestamp: new Date().toISOString(),
            logout_method: 'manual'
        });

        // End session and clear user identification in Mixpanel
        endSession();
        clearUser();

        await authService.signOut();
        router.push('/auth/login');
    };

    return (
        <Card className="min-w-4xl min-h-2xl">
            <CardHeader>
                <div>
                    <h1>{t('title')}</h1>
                    <p>{t('description')}</p>
                </div>
            </CardHeader>
            <CardBody>
                <form className="grid gap-2" onSubmit={handleSubmit(handleFormSubmit)}>
                    <div className='grid grid-cols-2 gap-2'>
                        <div>
                            <Input {...register("firstName")} variant='bordered' color="primary" placeholder='John' label={t('firstName')}></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.firstName?.message}</p>
                        </div>
                        <div>
                            <Input {...register("lastName")} variant='bordered' color="primary" placeholder='Doe' label={t('lastName')}></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.lastName?.message}</p>
                        </div>
                        <div className="col-span-2">
                            <Input {...register("email")} variant='bordered' color="primary" placeholder='john@example.com' label={t('email')} type="email"></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.email?.message}</p>
                        </div>
                    </div>

                    {errors.root && (
                        <div className="text-danger text-sm text-center">
                            {errors.root.message}
                        </div>
                    )}

                    <div className="flex gap-2">
                        {!isEditing && <Button color="primary" onPress={handleEdit}>
                            {t('edit')}
                        </Button>}
                        {isEditing && <Button color="secondary" type="submit">{t('save')} </Button>}
                        <Button color="danger" onPress={handleLogout}>
                            Logout
                        </Button>
                    </div>
                </form>
            </CardBody>
        </Card>
    );
};
