'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/mixpanelCLient';
import { CurrentUser } from '@/lib/user';

interface FeatureFlagTrackerProps {
    flagName: string;
    flagValue: boolean;
    currentUser: CurrentUser | null;
}

export function FeatureFlagTracker({ flagName, flagValue, currentUser }: FeatureFlagTrackerProps) {
    useEffect(() => {
        const tags = flagValue
            ? ['feature-flag-enabled', 'welcome-page-enabled', 'user-experience-b']
            : ['feature-flag-disabled', 'welcome-page-disabled', 'user-experience-a'];

        // Clear A/B test logging
        const variant = flagValue ? 'B' : 'A';
        const variantName = flagValue ? 'New Welcome Page (Green)' : 'Original Welcome Page (Blue)';

        console.log(`🧪 A/B TEST: ${flagName} = ${flagValue}`);
        console.log(`📊 Variant: ${variant} - ${variantName}`);
        console.log(`👤 User: ${currentUser?.email || 'Anonymous'}`);
        console.log(`🏷️  Tags: ${tags.join(', ')}`);

        trackEvent('Feature Flag Evaluated', {
            flag_name: flagName,
            flag_value: flagValue,
            user_authenticated: !!currentUser,
            supabase_user_id: currentUser?.id || null,
            user_email: currentUser?.email || null,
            page: 'home',
            tags: tags
        });
    }, [flagName, flagValue, currentUser]);

    return null; // This component doesn't render anything
}
