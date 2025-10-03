"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export const ThemeSwitcher = () => {
    const [isMounted, setIsMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    const handleLightMode = () => setTheme('light');
    const handleDarkMode = () => setTheme('dark');

    return (
        <div>
            The current theme is: {theme}
            <div className="flex gap-2">
                <button
                    className="bg-foreground text-background px-4 py-2 rounded-md"
                    onClick={handleLightMode}
                >
                    Light Mode
                </button>
                <button
                    className="bg-foreground text-background px-4 py-2 rounded-md"
                    onClick={handleDarkMode}
                >
                    Dark Mode
                </button>
            </div>
        </div>
    );
};
