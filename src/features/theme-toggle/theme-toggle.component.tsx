"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@heroui/button";
import { trackEvent } from "@/shared/lib/mixpanelCLient";

// Sun Icon Component
const SunIcon = ({ className }: { className?: string }) => (
    <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
);

// Moon Icon Component
const MoonIcon = ({ className }: { className?: string }) => (
    <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
);

export const ThemeToggle = () => {
    const [isMounted, setIsMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        setIsMounted(true);

        // Track theme preference loaded
        trackEvent('Theme Preference Loaded', {
            theme: theme || 'system',
            timestamp: new Date().toISOString(),
            source: 'system'
        });
    }, [theme]);

    if (!isMounted) return null;

    const handleLightMode = () => {
        trackEvent('Theme Changed', {
            previous_theme: theme || 'system',
            new_theme: 'light',
            timestamp: new Date().toISOString(),
            change_location: window.location.pathname
        });
        setTheme('light');
    };

    const handleDarkMode = () => {
        trackEvent('Theme Changed', {
            previous_theme: theme || 'system',
            new_theme: 'dark',
            timestamp: new Date().toISOString(),
            change_location: window.location.pathname
        });
        setTheme('dark');
    };

    return (
        <div className="flex gap-2">
            <Button
                size="md"
                variant={theme === 'light' ? 'solid' : 'bordered'}
                color={theme === 'light' ? 'primary' : 'default'}
                onPress={handleLightMode}
                startContent={<SunIcon className="w-4 h-4" />}
                isDisabled={theme === 'light'}
                className="flex cursor-pointer"
            >
                Light
            </Button>
            <Button
                size="md"
                variant={theme === 'dark' ? 'solid' : 'bordered'}
                color={theme === 'dark' ? 'primary' : 'default'}
                onPress={handleDarkMode}
                startContent={<MoonIcon className="w-4 h-4" />}
                isDisabled={theme === 'dark'}
                className="flex cursor-pointer"
            >
                Dark
            </Button>
        </div>
    );
};
