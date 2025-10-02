// app/components/ThemeSwitcher.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeSwitcher() {
    const [mounted, setMounted] = useState(false)
    const { theme, setTheme } = useTheme()

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <div>
            The current theme is: {theme}
            <div className="flex gap-2">
                <button className="bg-foreground text-background px-4 py-2 rounded-md" onClick={() => setTheme('light')}>Light Mode</button>
                <button className="bg-foreground text-background px-4 py-2 rounded-md" onClick={() => setTheme('dark')}>Dark Mode</button>
            </div>
        </div>
    )
};