"use client";

import { useLocale } from 'next-intl';
import { Button } from '@heroui/button';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from '@/shared/config/navigation';
import { trackEvent } from '@/shared/lib/mixpanelCLient';

export const LanguageSwitch = () => {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);

        // Track language preference loaded
        const storedLocale = localStorage.getItem('preferred-locale');
        const currentLocale = storedLocale || locale;

        trackEvent('Language Preference Loaded', {
            language: currentLocale,
            timestamp: new Date().toISOString(),
            source: storedLocale ? 'localStorage' : 'default'
        });
    }, [locale]);

    const handleLanguageChange = (newLocale: string) => {
        // Track language change
        trackEvent('Language Changed', {
            previous_language: locale,
            new_language: newLocale,
            timestamp: new Date().toISOString(),
            change_location: pathname
        });

        // Store the locale preference in localStorage
        localStorage.setItem('preferred-locale', newLocale);
        // Navigate to the same page with the new locale
        router.push(pathname, { locale: newLocale });
    };

    if (!isMounted) return null;

    return (
        <div className="flex gap-2">
            <Button
                size="sm"
                variant={locale === 'en' ? 'solid' : 'bordered'}
                color={locale === 'en' ? 'primary' : 'default'}
                onClick={() => handleLanguageChange('en')}
            >
                EN
            </Button>
            <Button
                size="sm"
                variant={locale === 'ua' ? 'solid' : 'bordered'}
                color={locale === 'ua' ? 'primary' : 'default'}
                onClick={() => handleLanguageChange('ua')}
            >
                UA
            </Button>
        </div>
    );
};
