import { createClient } from '@/utils/supabase/client'
import { type IProfileFormData, type IProfile, profileTableSchema } from '@/types/profile'
import * as Sentry from '@sentry/nextjs'

/**
 * Client-side profile service for mutations
 * 
 * WHY THIS EXISTS SEPARATELY:
 * - Client components need to make API calls after user interactions
 * - Form submissions require client-side authentication
 * - Server components can't handle form state or user interactions
 * - We need different Supabase client for client-side operations
 * 
 * ARCHITECTURAL PATTERN:
 * This follows the "Server for data fetching, Client for mutations" pattern:
 * - Server: Initial data loading (profile.ts)
 * - Client: User-triggered updates (profile-client.ts)
 * 
 * This separation enables:
 * 1. Streaming initial data (no loading states)
 * 2. Optimistic updates for better UX
 * 3. Proper error handling for user actions
 * 4. Type-safe form submissions
 */
export const profileClientService = {
    /**
     * Updates user profile data from form submission
     * 
     * WHY CLIENT-SIDE:
     * - Form submissions are user-triggered events
     * - Need to handle form state and validation
     * - Provide immediate feedback to user
     * - Enable optimistic updates in the future
     * 
     * @param profileData - Form data from react-hook-form
     * @returns Promise<IProfile> - Updated profile data
     * @throws Error if update fails or user not authenticated
     */
    async updateProfile(profileData: IProfileFormData): Promise<IProfile> {
        try {
            // Client-side Supabase client with session-based auth
            const supabase = createClient()
            const { data: { user } } = await supabase.auth.getUser()

            if (!user) {
                const error = new Error('User not authenticated')
                Sentry.captureException(error, {
                    tags: {
                        operation: 'updateProfile',
                        context: 'client',
                    },
                })
                throw error
            }

            // Update profile with form data
            // Note: We transform camelCase form data to snake_case database fields
            const { data, error } = await supabase
                .from('profiles')
                .update({
                    first_name: profileData.firstName,
                    last_name: profileData.lastName,
                    email: profileData.email,
                    address: profileData.address,
                    bio: profileData.bio,
                    updated_at: new Date().toISOString()
                })
                .eq('id', user.id)
                .select()
                .single()

            if (error) {
                Sentry.captureException(error, {
                    tags: {
                        operation: 'updateProfile',
                        context: 'client',
                        userId: user.id,
                    },
                    extra: {
                        profileData: {
                            firstName: profileData.firstName,
                            lastName: profileData.lastName,
                            email: profileData.email,
                        },
                    },
                })
                throw error
            }

            // Validate response data for type safety
            const updatedProfile = profileTableSchema.parse(data)

            // Track successful profile update
            Sentry.addBreadcrumb({
                message: 'Profile updated successfully',
                category: 'profile',
                level: 'info',
                data: {
                    userId: user.id,
                },
            })

            return updatedProfile
        } catch (error) {
            // Re-throw after logging to Sentry
            if (error instanceof Error && error.message !== 'User not authenticated') {
                Sentry.captureException(error, {
                    tags: {
                        operation: 'updateProfile',
                        context: 'client',
                    },
                })
            }
            throw error
        }
    },

    /**
     * Creates a new profile for first-time users
     * 
     * WHY THIS EXISTS:
     * - Some users might not have profiles yet
     * - Handles the case where profile data is missing
     * - Provides fallback for profile creation
     * 
     * @param profileData - Partial profile data
     * @returns Promise<IProfile> - Created profile data
     */
    async createProfile(profileData: Partial<IProfileFormData>): Promise<IProfile> {
        try {
            const supabase = createClient()
            const { data: { user } } = await supabase.auth.getUser()

            if (!user) {
                const error = new Error('User not authenticated')
                Sentry.captureException(error, {
                    tags: {
                        operation: 'createProfile',
                        context: 'client',
                    },
                })
                throw error
            }

            // Create new profile with user ID and form data
            const { data, error } = await supabase
                .from('profiles')
                .insert({
                    id: user.id,
                    first_name: profileData.firstName || '',
                    last_name: profileData.lastName || '',
                    email: user.email || '', // Use auth email as fallback
                    address: profileData.address || '',
                    bio: profileData.bio || ''
                })
                .select()
                .single()

            if (error) {
                Sentry.captureException(error, {
                    tags: {
                        operation: 'createProfile',
                        context: 'client',
                        userId: user.id,
                    },
                    extra: {
                        profileData: {
                            firstName: profileData.firstName,
                            lastName: profileData.lastName,
                            email: user.email,
                        },
                    },
                })
                throw error
            }

            // Validate response data for type safety
            const newProfile = profileTableSchema.parse(data)

            // Track successful profile creation
            Sentry.addBreadcrumb({
                message: 'Profile created successfully',
                category: 'profile',
                level: 'info',
                data: {
                    userId: user.id,
                },
            })

            return newProfile
        } catch (error) {
            // Re-throw after logging to Sentry
            if (error instanceof Error && error.message !== 'User not authenticated') {
                Sentry.captureException(error, {
                    tags: {
                        operation: 'createProfile',
                        context: 'client',
                    },
                })
            }
            throw error
        }
    }
}
