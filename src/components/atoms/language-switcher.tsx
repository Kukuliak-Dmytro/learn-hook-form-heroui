"use client";

import { useLocale } from 'next-intl';
import { Button } from '@heroui/button';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from '@/i18n/navigation';

export const LanguageSwitcher = () => {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleLanguageChange = (newLocale: string) => {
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
