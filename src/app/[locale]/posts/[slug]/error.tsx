"use client";

import { PageError } from "@/shared/ui/error-boundary";

export default function PostError({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <PageError
            title="Failed to load post"
            message="We couldn't load this post. It might not exist or there was a connection issue."
            onRetry={reset}
            onGoHome={() => window.location.href = '/posts'}
        />
    );
}
