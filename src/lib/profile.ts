import { createClient } from '@/utils/supabase/server'
import { type IProfile, profileTableSchema } from '@/types/profile'

/**
 * Server-side profile service for data fetching
 * 
 * WHY THIS EXISTS:
 * - Server-side data fetching eliminates client-side loading states
 * - Enables streaming with React Suspense boundaries
 * - Reduces client bundle size by moving data fetching to server
 * - Provides better SEO and initial page load performance
 * 
 * ARCHITECTURAL DECISION:
 * We separate server and client services because:
 * 1. Server components can't use client-side Supabase client
 * 2. Client components need different authentication patterns
 * 3. Server-side fetching enables streaming and better UX
 * 4. Client-side mutations are still needed for form updates
 */
export const profileService = {
    /**
     * Fetches user profile data on the server
     * 
     * STREAMING BENEFIT:
     * This function runs on the server during SSR, allowing the page to:
     * 1. Start rendering immediately with Suspense fallback
     * 2. Stream the profile data when it's ready
     * 3. Eliminate the "double loading" problem we had before
     * 
     * @returns Promise<IProfile> - User's profile data
     * @throws Error if user is not authenticated
     */
    async getProfile(): Promise<IProfile> {
        // Server-side Supabase client with cookie-based auth
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            throw new Error('User not authenticated')
        }

        // Fetch profile data from database
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single()

        if (error) {
            throw error
        }

        // Validate data structure to ensure type safety
        // This prevents runtime errors from malformed data
        return profileTableSchema.parse(data)
    }
}
