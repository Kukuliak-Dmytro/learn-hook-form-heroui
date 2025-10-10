import { useQuery } from '@tanstack/react-query';
import { Profile } from '@/shared/lib/db/schema';
import { httpClient } from '../lib/http';


/**
 * TanStack Query hook for getting the current user
 * 
 * FEATURES:
 * - Direct API call to /api/profiles
 * - Automatic caching and background refetching
 * - Loading and error states
 * - DevTools integration
 * - Graceful handling of unauthenticated users
 */
export function useProfile() {
    return useQuery({
        queryKey: ['profile'],
        queryFn: async (): Promise<Profile | null> => {
            try {
                const response = await httpClient.get('profiles');
                const profile: Profile = await response.json();

                // Transform Profile to CurrentUser format
                return profile;
            } catch (error) {
                console.error('Error fetching profile:', error);
                return null;
            }
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: 1,
        refetchOnWindowFocus: false, // Don't refetch when window regains focus
    });
}
