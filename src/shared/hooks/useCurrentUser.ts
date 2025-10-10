import { useQuery } from '@tanstack/react-query';
import { Profile } from '@/shared/lib/db/schema';

/**
 * CurrentUser type - Profile with required fields for display
 * This represents the current user with their profile information
 */
export type CurrentUser = {
    id: string;
    email: string;
    firstName: string;
    lastName: string | null;
    createdAt: Date;
    updatedAt: Date | null;
};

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
export function useCurrentUser() {
    return useQuery({
        queryKey: ['currentUser'],
        queryFn: async (): Promise<CurrentUser | null> => {
            try {
                const response = await fetch('/api/profiles');

                if (!response.ok) {
                    if (response.status === 401) {
                        // User is not authenticated - return null gracefully
                        return null;
                    }
                    throw new Error(`Failed to fetch user: ${response.statusText}`);
                }

                const profile: Profile = await response.json();

                // Transform Profile to CurrentUser format
                return {
                    id: profile.id,
                    email: profile.email,
                    firstName: profile.firstName,
                    lastName: profile.lastName || '',
                    createdAt: profile.createdAt,
                    updatedAt: profile.updatedAt || profile.createdAt,
                };
            } catch (error) {
                console.error('Error fetching current user:', error);
                return null;
            }
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: 1,
        refetchOnWindowFocus: false, // Don't refetch when window regains focus
    });
}
