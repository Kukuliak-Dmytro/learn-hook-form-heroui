import { createClient } from '@/utils/supabase/client'
import { type IProfileFormData, type IProfile, profileTableSchema } from '@/types/profile'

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
        // Client-side Supabase client with session-based auth
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            throw new Error('User not authenticated')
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
            throw error
        }

        // Validate response data for type safety
        return profileTableSchema.parse(data)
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
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            throw new Error('User not authenticated')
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
            throw error
        }

        // Validate response data for type safety
        return profileTableSchema.parse(data)
    }
}
