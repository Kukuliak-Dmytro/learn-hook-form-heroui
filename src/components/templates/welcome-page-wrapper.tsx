'use client';

import { useCurrentUser } from "@/hooks/useCurrentUser";
import WelcomePage from "@/components/templates/welcome-page";

interface WelcomePageWrapperProps {
    flagValue: boolean;
}

export default function WelcomePageWrapper({ flagValue }: WelcomePageWrapperProps) {
    const { data: currentUser, isLoading: userLoading, error: userError } = useCurrentUser();

    // Show loading state while fetching data
    if (userLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    // Show error state if user fetch failed
    if (userError) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Error loading user data</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <WelcomePage
            currentUser={currentUser || null}
            flagValue={flagValue}
        />
    );
}
