"use client";

import { PageError } from "@/shared/ui/error-boundary";

export default function ProfileError({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <PageError
            title="Failed to load profile"
            message="We couldn't load your profile information. Please try again."
            onRetry={reset}
            onGoHome={() => window.location.href = '/'}
        />
    );
}
