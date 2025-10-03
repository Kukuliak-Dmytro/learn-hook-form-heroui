'use client';

import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider } from "next-themes";

interface IProvidersProps {
    children: React.ReactNode;
}

export const Providers = ({ children }: IProvidersProps) => {
    return (
        <HeroUIProvider>
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
                {children}
            </ThemeProvider>
        </HeroUIProvider>
    );
};
