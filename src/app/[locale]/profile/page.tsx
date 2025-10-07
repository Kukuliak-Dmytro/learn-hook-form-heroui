import { Suspense } from "react";
import { Spinner } from "@heroui/spinner";
import { useTranslations } from "next-intl";
import { profileService } from "@/lib/profile";
import { ProfileFormClient } from "@/components/organisms/profile-form-client";

/**
 * Loading fallback for Suspense boundary
 * 
 * WHY THIS EXISTS:
 * - Shows while profile data is loading on server
 * - Provides better UX than blank screen
 * - Uses i18n for proper localization
 * - Consistent with app's loading patterns
 */
function ProfileLoading() {
    const t = useTranslations('auth.profile');

    return (
        <div className="flex justify-center items-center min-h-96">
            <div className="text-center">
                <Spinner size="lg" />
                <p className="mt-4 text-default-500">{t('loadingData')}</p>
            </div>
        </div>
    );
}

/**
 * Server component that fetches profile data
 * 
 * WHY THIS IS A SERVER COMPONENT:
 * - Can directly call server-side profile service
 * - Runs on the server during SSR/SSG
 * - Enables streaming with Suspense boundaries
 * - Reduces client bundle size
 * 
 * STREAMING ARCHITECTURE:
 * This component is wrapped in Suspense, which means:
 * 1. Page renders immediately with loading fallback
 * 2. This component streams in when data is ready
 * 3. No "double loading" - single smooth transition
 * 4. Better perceived performance
 */
async function ProfileData() {
    // Server-side data fetching - this runs on the server
    const profile = await profileService.getProfile();

    // Pass data to client component for interactivity
    return <ProfileFormClient initialData={profile} />;
}

/**
 * Profile page - demonstrates streaming architecture
 * 
 * ARCHITECTURAL PATTERN:
 * This page uses the "Server for data, Client for interactions" pattern:
 * 
 * 1. SERVER COMPONENT (ProfileData):
 *    - Fetches profile data on the server
 *    - Runs during SSR/SSG
 *    - Enables streaming with Suspense
 * 
 * 2. CLIENT COMPONENT (ProfileFormClient):
 *    - Handles form interactions
 *    - Manages form state with react-hook-form
 *    - Makes API calls for updates
 * 
 * 3. SUSPENSE BOUNDARY:
 *    - Shows loading state while data fetches
 *    - Streams in content when ready
 *    - Eliminates double loading states
 * 
 * BENEFITS:
 * - Better performance (server-side data fetching)
 * - Better UX (streaming, no double loading)
 * - Smaller client bundle (server components)
 * - SEO friendly (server-rendered content)
 */
export default function ProfilePage() {
    return (
        <Suspense fallback={<ProfileLoading />}>
            <ProfileData />
        </Suspense>
    );
}