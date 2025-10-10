"use client";

import { PageError } from "@/shared/ui/error-boundary";

export default function PostsError({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <PageError
            title="Failed to load posts"
            message="We couldn't load the posts. This might be a temporary issue."
            onRetry={reset}
            onGoHome={() => window.location.href = '/'}
        />
    );
}
