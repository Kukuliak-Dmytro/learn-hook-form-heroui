import { Profile } from '@/shared/lib/db/schema';
import { selectProfile } from '@/shared/lib/db/queries/profile/select';
import { createClient } from '@/shared/lib/supabase/server';

/**
 * Server-side profile service
 * 
 * PHILOSOPHY:
 * - Use server-side Supabase client for server components
 * - Direct database access for better performance
 * - No HTTP overhead for server-side operations
 */
export const profileAPI = {
    async getProfile(): Promise<Profile> {
        const supabase = await createClient();

        // Get the current user from Supabase session
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            throw new Error('Unauthorized');
        }

        const profile = await selectProfile(user.id);

        if (!profile) {
            throw new Error('Profile not found');
        }

        return profile;
    },
};
