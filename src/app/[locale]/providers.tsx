'use client';

import { HeroUIProvider } from '@heroui/react';
import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from 'next-intl';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { getQueryClient } from '@/shared/lib/get-query-client';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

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
    // NOTE: Avoid useState when initializing the query client if you don't
    //       have a suspense boundary between this and the code that may
    //       suspend because React will throw away the client on the initial
    //       render if it suspends and there is no boundary
    const queryClient = getQueryClient()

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
