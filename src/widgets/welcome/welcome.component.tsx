'use client';

import { Button } from "@heroui/button";
import { Card, CardHeader, CardBody } from "@heroui/card";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useCurrentUser } from "@/shared/hooks/useCurrentUser";

interface WelcomeProps {
    flagValue: boolean;
}

export const Welcome = ({ flagValue }: WelcomeProps) => {
    const { data: currentUser, isLoading: userLoading, error: userError } = useCurrentUser();
    const t = useTranslations('home');
    const tAuth = useTranslations('auth');

    // Show loading state while fetching data
    if (userLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    // Show error state if user fetch failed
    if (userError) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">Error loading user data</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Hero Section */}
                <div className="text-center space-y-6">
                    <h1 className="text-4xl font-bold text-gray-900">
                        {currentUser ?
                            t('welcomeBack', { name: currentUser.firstName }) :
                            t('title')
                        }
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        {t('description')}
                    </p>
                </div>

                {/* Feature Flag Status */}
                <div className="text-center">
                    <div className={`inline-block border rounded-lg px-4 py-2 ${flagValue
                        ? 'bg-green-100 border-green-200 text-green-800'
                        : 'bg-blue-100 border-blue-200 text-blue-800'
                        }`}>
                        <p className="font-medium">
                            Feature Flag Status: {flagValue ? 'Enabled' : 'Disabled'}
                        </p>
                    </div>
                </div>

                {/* Main Content Card */}
                <Card className="max-w-2xl mx-auto shadow-xl">
                    <CardHeader className="text-center pb-4">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            {currentUser ? 'Welcome to your Dashboard' : 'Get Started'}
                        </h2>
                    </CardHeader>
                    <CardBody className="space-y-6">
                        {currentUser ? (
                            // Authenticated user content
                            <div className="text-center space-y-4">
                                <p className="text-gray-600">
                                    Hello {currentUser.firstName}! You&apos;re successfully logged in.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/profile">
                                        <Button
                                            color="primary"
                                            size="lg"
                                            className="w-full sm:w-auto px-8 py-3"
                                        >
                                            {tAuth('profile.title')}
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        ) : (
                            // Unauthenticated user content
                            <div className="text-center space-y-4">
                                <p className="text-gray-600">
                                    Please sign in or create an account to continue.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/auth/register">
                                        <Button
                                            color="primary"
                                            size="lg"
                                            className="w-full sm:w-auto px-8 py-3"
                                        >
                                            {tAuth('register.createAccount')}
                                        </Button>
                                    </Link>
                                    <Link href="/auth/login">
                                        <Button
                                            color="secondary"
                                            variant="bordered"
                                            size="lg"
                                            className="w-full sm:w-auto px-8 py-3"
                                        >
                                            {tAuth('login.signIn')}
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};
