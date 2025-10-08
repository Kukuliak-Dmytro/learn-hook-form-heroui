'use client';

import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody } from "@heroui/card";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { trackEvent } from "@/lib/mixpanelCLient";
import { useEffect } from "react";
import { CurrentUser } from "@/lib/user";

interface WelcomeVariantBProps {
    currentUser: CurrentUser | null;
}

export default function WelcomeVariantB({ currentUser }: WelcomeVariantBProps) {
    const t = useTranslations('home.variantB');
    const tShared = useTranslations('home');

    useEffect(() => {
        trackEvent('Welcome Page Viewed', {
            variant: 'B',
            page: 'welcome',
            user_authenticated: !!currentUser,
            supabase_user_id: currentUser?.id || null,
            user_email: currentUser?.email || null,
            feature_flag_enabled: true,
            flag_name: 'welcome-page',
            flag_value: true,
            tags: ['welcome-page-enabled', 'user-experience-b', 'feature-flag-enabled']
        });
    }, [currentUser]);

    const handleRegisterClick = () => {
        trackEvent('Welcome Page CTA Clicked', {
            variant: 'B',
            cta_type: 'register',
            page: 'welcome',
            flag_name: 'welcome-page',
            flag_value: true,
            tags: ['welcome-page-enabled', 'user-experience-b', 'feature-flag-enabled']
        });
    };

    const handleLoginClick = () => {
        trackEvent('Welcome Page CTA Clicked', {
            variant: 'B',
            cta_type: 'login',
            page: 'welcome',
            flag_name: 'welcome-page',
            flag_value: true,
            tags: ['welcome-page-enabled', 'user-experience-b', 'feature-flag-enabled']
        });
    };

    const handleDemoClick = () => {
        trackEvent('Welcome Page CTA Clicked', {
            variant: 'B',
            cta_type: 'demo',
            page: 'welcome',
            flag_name: 'welcome-page',
            flag_value: true,
            tags: ['welcome-page-enabled', 'user-experience-b', 'feature-flag-enabled']
        });
    };

    return (
        <div className="min-h-screen p-8 bg-gradient-to-br from-green-50 to-emerald-100">
            <div className="max-w-5xl mx-auto space-y-10">
                {/* Hero Section */}
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-gray-900">
                        {currentUser ?
                            tShared('welcomeBack', { name: currentUser.firstName }) :
                            t('title')
                        }
                    </h1>
                    <p className="text-lg text-gray-600">
                        {t('subtitle')}
                    </p>
                </div>

                {/* Benefits Section */}
                <Card className="max-w-3xl mx-auto shadow-xl">
                    <CardHeader className="text-center">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            {t('benefits.title')}
                        </h2>
                    </CardHeader>
                    <CardBody className="space-y-6">
                        <p className="text-center text-gray-600 text-lg">
                            {t('description')}
                        </p>

                        {/* Benefits List */}
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                                <div className="text-2xl">✅</div>
                                <span className="text-gray-700 font-medium">
                                    {t('benefits.benefit1')}
                                </span>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                                <div className="text-2xl">✅</div>
                                <span className="text-gray-700 font-medium">
                                    {t('benefits.benefit2')}
                                </span>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                                <div className="text-2xl">✅</div>
                                <span className="text-gray-700 font-medium">
                                    {t('benefits.benefit3')}
                                </span>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                            <Link href="/auth/register" onClick={handleRegisterClick}>
                                <Button
                                    color="success"
                                    size="lg"
                                    className="w-full sm:w-auto px-10 py-3 text-lg font-bold"
                                >
                                    {t('ctaPrimary')}
                                </Button>
                            </Link>
                            <Link href="/auth/login" onClick={handleLoginClick}>
                                <Button
                                    color="default"
                                    variant="bordered"
                                    size="lg"
                                    className="w-full sm:w-auto px-8 py-3 text-lg"
                                >
                                    {tShared('signIn')}
                                </Button>
                            </Link>
                        </div>

                        <div className="text-center">
                            <Button
                                color="primary"
                                variant="light"
                                size="md"
                                onClick={handleDemoClick}
                                className="px-6 py-2"
                            >
                                {t('ctaSecondary')}
                            </Button>
                        </div>
                    </CardBody>
                </Card>

                {/* Urgency Message */}
                <div className="text-center">
                    <div className="inline-block bg-orange-100 border border-orange-200 rounded-lg px-6 py-3">
                        <p className="text-orange-800 font-medium">
                            ⚡ Limited time offer - Start your free trial today!
                        </p>
                    </div>
                </div>

                {/* A/B Test Group Indicator */}
                <div className="text-center">
                    <div className="inline-block bg-green-100 border border-green-200 rounded-lg px-4 py-2">
                        <p className="text-green-800 font-medium">
                            {tShared('groupB')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
