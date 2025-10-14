"use client";

import { ThemeToggle } from '@/features/theme-toggle';
import { LanguageSwitch } from '@/features/language-switch';
import { Button } from '@heroui/button';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';

export const Header = () => {
    const t = useTranslations('navigation');
    const locale = useLocale();

    return (
        <header className="bg-content1 shadow-sm border-b border-divider">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href={`/${locale}`} className="text-xl font-semibold text-foreground">
                            Auth App
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <nav className="hidden md:flex items-center space-x-4">
                        <Link
                            href={`/${locale}`}
                            className="text-foreground hover:text-primary transition-colors text-sm"
                        >
                            {t('home')}
                        </Link>
                        <Link
                            href={`/${locale}/profile`}
                            className="text-foreground hover:text-primary transition-colors text-sm"
                        >
                            {t('profile')}
                        </Link>
                        <Link
                            href={`/${locale}/posts`}
                            className="text-foreground hover:text-primary transition-colors text-sm"
                        >
                            {t('posts')}
                        </Link>
                        <Link
                            href={`/${locale}/posts-props`}
                            className="text-foreground hover:text-primary transition-colors text-sm"
                        >
                            {t('postsProps')}
                        </Link>
                        <Link
                            href={`/${locale}/architecture-demo`}
                            className="text-foreground hover:text-primary transition-colors text-sm font-semibold"
                        >
                            {t('archDemo')}
                        </Link>
                    </nav>

                    {/* Right side controls */}
                    <div className="flex items-center space-x-4">
                        <LanguageSwitch />
                        <ThemeToggle />

                        {/* Mobile menu button */}
                        <Button
                            isIconOnly
                            variant="light"
                            className="md:hidden"
                            aria-label="Menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </Button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="md:hidden border-t border-divider">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        <Link
                            href={`/${locale}`}
                            className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
                        >
                            {t('home')}
                        </Link>
                        <Link
                            href={`/${locale}/profile`}
                            className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
                        >
                            {t('profile')}
                        </Link>
                        <Link
                            href={`/${locale}/posts`}
                            className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
                        >
                            {t('posts')}
                        </Link>
                        <Link
                            href={`/${locale}/posts-props`}
                            className="block px-3 py-2 text-foreground hover:text-primary transition-colors"
                        >
                            {t('postsProps')}
                        </Link>
                        <Link
                            href={`/${locale}/architecture-demo`}
                            className="block px-3 py-2 text-foreground hover:text-primary transition-colors font-semibold"
                        >
                            {t('archDemo')}
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};
