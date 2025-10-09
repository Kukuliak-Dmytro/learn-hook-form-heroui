'use client';

import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from 'next-intl';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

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
    
    // Create QueryClient instance (only once per app)
    const [queryClient] = useState(() => new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 5 * 60 * 1000, // 5 minutes
                retry: 1,
            },
        },
    }));

    return (
        <QueryClientProvider client={queryClient}>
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
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    );
};
