import { InsertProfile, Profile } from '@/shared/lib/db/schema';
import { insertProfile, selectProfile } from './profile.query';

/**
 * Server-side profile service
 * 
 * PHILOSOPHY:
 * - Use server-side Supabase client for server components
 * - Direct database access for better performance
 * - No HTTP overhead for server-side operations
 */
export const profileAPI = {
    async getProfile(id: string): Promise<Profile> {
        const profile = await selectProfile(id);

        if (!profile) {
            throw new Error('Profile not found');
        }

        return profile;
    },
    async createProfile(profileData: InsertProfile): Promise<Profile> {
        const profile = await insertProfile(profileData);

        return profile;
    }
};
