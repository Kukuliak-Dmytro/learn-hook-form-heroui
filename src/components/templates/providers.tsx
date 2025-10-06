'use client';

import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from 'next-intl';
import uaMessages from '../../../messages/ua.json';

interface IProvidersProps {
    children: React.ReactNode;
}

export const Providers = ({ children }: IProvidersProps) => {
    // Dynamically resolve timezone to avoid ENVIRONMENT_FALLBACK error
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return (
        <HeroUIProvider>
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
                <NextIntlClientProvider
                    locale="ua"
                    messages={uaMessages}
                    timeZone={timeZone}
                >
                    {children}
                </NextIntlClientProvider>
            </ThemeProvider>
        </HeroUIProvider>
    );
};
