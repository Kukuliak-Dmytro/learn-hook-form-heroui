"use client";

import { ThemeSwitcher } from '@/components/atoms/theme-switcher';
import { LanguageSwitcher } from '@/components/atoms/language-switcher';
import Link from 'next/link';

export const Header = () => {
    return (
        <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-xl font-semibold text-gray-900 dark:text-white">
                            Auth App
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <LanguageSwitcher />
                        <ThemeSwitcher />
                    </div>
                </div>
            </div>
        </header>
    );
};
