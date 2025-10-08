'use client';

import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from 'next-intl';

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
                    {children}
                </NextIntlClientProvider>
            </HeroUIProvider>
        </ThemeProvider>
    );
};
