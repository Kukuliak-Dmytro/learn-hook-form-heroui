'use client';

import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from 'next-intl';
import uaMessages from '../../../messages/ua.json';

interface IProvidersProps {
    children: React.ReactNode;
}

export const Providers = ({ children }: IProvidersProps) => {
    return (
        <HeroUIProvider>
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
                <NextIntlClientProvider locale="ua" messages={uaMessages}>
                    {children}
                </NextIntlClientProvider>
            </ThemeProvider>
        </HeroUIProvider>
    );
};
