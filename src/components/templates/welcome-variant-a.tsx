'use client';

import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody } from "@heroui/card";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { trackEvent } from "@/lib/mixpanelCLient";
import { useEffect } from "react";
import { CurrentUser } from "@/lib/user";

interface WelcomeVariantAProps {
    currentUser: CurrentUser | null;
}

export default function WelcomeVariantA({ currentUser }: WelcomeVariantAProps) {
    const t = useTranslations('home.variantA');
    const tShared = useTranslations('home');

    useEffect(() => {
        trackEvent('Welcome Page Viewed', {
            variant: 'A',
            page: 'welcome',
            user_authenticated: !!currentUser,
            supabase_user_id: currentUser?.id || null,
            user_email: currentUser?.email || null,
            feature_flag_enabled: false,
            flag_name: 'welcome-page',
            flag_value: false,
            tags: ['welcome-page-disabled', 'user-experience-a', 'feature-flag-disabled']
        });
    }, [currentUser]);

    const handleRegisterClick = () => {
        trackEvent('Welcome Page CTA Clicked', {
            variant: 'A',
            cta_type: 'register',
            page: 'welcome',
            flag_name: 'welcome-page',
            flag_value: false,
            tags: ['welcome-page-disabled', 'user-experience-a', 'feature-flag-disabled']
        });
    };

    const handleLoginClick = () => {
        trackEvent('Welcome Page CTA Clicked', {
            variant: 'A',
            cta_type: 'login',
            page: 'welcome',
            flag_name: 'welcome-page',
            flag_value: false,
            tags: ['welcome-page-disabled', 'user-experience-a', 'feature-flag-disabled']
        });
    };

    const handleDemoClick = () => {
        trackEvent('Welcome Page CTA Clicked', {
            variant: 'A',
            cta_type: 'demo',
            page: 'welcome',
            flag_name: 'welcome-page',
            flag_value: false,
            tags: ['welcome-page-disabled', 'user-experience-a', 'feature-flag-disabled']
        });
    };

    return (
        <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="max-w-6xl mx-auto space-y-12">
                {/* Hero Section */}
                <div className="text-center space-y-6">
                    <h1 className="text-5xl font-bold text-gray-900">
                        {currentUser ?
                            tShared('welcomeBack', { name: currentUser.firstName }) :
                            t('title')
                        }
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        {t('subtitle')}
                    </p>
                    <p className="text-lg text-gray-500 max-w-3xl mx-auto">
                        {t('description')}
                    </p>
                </div>

                {/* Main CTA Card */}
                <Card className="max-w-4xl mx-auto shadow-2xl">
                    <CardHeader className="text-center pb-4">
                        <h2 className="text-3xl font-semibold text-gray-800">
                            {t('features.title')}
                        </h2>
                    </CardHeader>
                    <CardBody className="space-y-8">
                        {/* Features Grid */}
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="text-center p-4">
                                <div className="text-4xl mb-2">🚀</div>
                                <h3 className="text-lg font-semibold text-gray-700">
                                    {t('features.feature1')}
                                </h3>
                            </div>
                            <div className="text-center p-4">
                                <div className="text-4xl mb-2">🔒</div>
                                <h3 className="text-lg font-semibold text-gray-700">
                                    {t('features.feature2')}
                                </h3>
                            </div>
                            <div className="text-center p-4">
                                <div className="text-4xl mb-2">📱</div>
                                <h3 className="text-lg font-semibold text-gray-700">
                                    {t('features.feature3')}
                                </h3>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/auth/register" onClick={handleRegisterClick}>
                                <Button
                                    color="primary"
                                    size="lg"
                                    className="w-full sm:w-auto px-8 py-3 text-lg font-semibold"
                                >
                                    {t('ctaPrimary')}
                                </Button>
                            </Link>
                            <Link href="/auth/login" onClick={handleLoginClick}>
                                <Button
                                    color="secondary"
                                    variant="bordered"
                                    size="lg"
                                    className="w-full sm:w-auto px-8 py-3 text-lg"
                                >
                                    {tShared('signIn')}
                                </Button>
                            </Link>
                            <Button
                                color="default"
                                variant="light"
                                size="lg"
                                onClick={handleDemoClick}
                                className="w-full sm:w-auto px-8 py-3 text-lg"
                            >
                                {t('ctaSecondary')}
                            </Button>
                        </div>
                    </CardBody>
                </Card>

                {/* Trust Indicators */}
                <div className="text-center text-sm text-gray-500">
                    <p>Trusted by 10,000+ users worldwide</p>
                </div>

                {/* A/B Test Group Indicator */}
                <div className="text-center">
                    <div className="inline-block bg-blue-100 border border-blue-200 rounded-lg px-4 py-2">
                        <p className="text-blue-800 font-medium">
                            {tShared('groupA')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
