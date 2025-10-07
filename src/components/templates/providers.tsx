'use client';

import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from 'next-intl';
import uaMessages from '../../../messages/ua.json';
import { initMixpanel, trackEvent } from '@/lib/mixpanelCLient';
import { MixpanelTracker } from './mixpanel-tracker';
import { useEffect, Suspense } from 'react';

interface IProvidersProps {
    children: React.ReactNode;
}

export const Providers = ({ children }: IProvidersProps) => {
    // Dynamically resolve timezone to avoid ENVIRONMENT_FALLBACK error
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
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
    }, []);
    return (
        <HeroUIProvider>
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
                <NextIntlClientProvider
                    locale="ua"
                    messages={uaMessages}
                    timeZone={timeZone}
                >
                    <Suspense fallback={null}>
                        <MixpanelTracker />
                    </Suspense>
                    {children}
                </NextIntlClientProvider>
            </ThemeProvider>
        </HeroUIProvider>
    );
};
