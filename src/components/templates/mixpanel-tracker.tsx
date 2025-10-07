'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackPageView } from '@/lib/mixpanelCLient';

export function MixpanelTracker() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        // Note: We're keeping manual page view tracking for enhanced properties
        // Autocapture will also track page views, but with basic properties
        // Our manual tracking adds additional context like search params, auth status, etc.
        const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
        trackPageView(url);
    }, [pathname, searchParams]);

    return null; // This component doesn't render anything
}
