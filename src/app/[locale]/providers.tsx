'use client';

import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from 'next-intl';
import { MixpanelTracker } from '@/components/templates/mixpanel-tracker';
import { Suspense } from 'react';

interface IProvidersProps {
    children: React.ReactNode;
    params: {
        locale: string;
    };
    messages: Record<string, unknown>;
}

export const Providers = ({ children, params, messages }: IProvidersProps) => {
    // Dynamically resolve timezone to avoid ENVIRONMENT_FALLBACK error
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return (
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <HeroUIProvider>
                <NextIntlClientProvider
                    locale={params.locale}
                    messages={messages}
                    timeZone={timeZone}
                >
                    <Suspense fallback={<div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>}>
                        <MixpanelTracker />
                    </Suspense>
                    {children}
                </NextIntlClientProvider>
            </HeroUIProvider>
        </ThemeProvider>
    );
};
