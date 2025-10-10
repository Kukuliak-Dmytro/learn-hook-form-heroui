'use client';

import { useEffect } from 'react';
import { initMixpanel, trackEvent } from '@/shared/lib/mixpanelCLient';
import '@/shared/lib/mixpanel-diagnostics'; // Import diagnostics

export function MixpanelInitializer() {
    useEffect(() => {
        const success = initMixpanel(); // Initialize Mixpanel
        if (success) {
            // Track app initialization
            trackEvent('App Initialized', {
                timestamp: new Date().toISOString(),
                userAgent: navigator.userAgent,
                url: window.location.href
            });
        }

        // Make diagnostics available in development
        if (process.env.NODE_ENV === 'development') {
            console.log('🔧 Mixpanel diagnostics available. Run runMixpanelDiagnostics() in console.');
        }
    }, []);

    return null; // This component doesn't render anything
}
