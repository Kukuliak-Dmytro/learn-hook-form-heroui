"use client";

import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import Link from "next/link";
import { Divider } from "@heroui/divider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { trackEvent, identifyUser, getSessionId } from "@/lib/mixpanelCLient";
import { authService } from "@/services/auth";
import { useRouter } from "@/i18n/navigation";
import { useErrorTranslator } from "@/utils/errorTranslator";
import { createValidationSchemas } from "@/utils/validation";
import { type ILoginFormData } from "@/types";
import * as Sentry from '@sentry/nextjs';
import { useMemo } from "react";

export const LoginForm = () => {
    const t = useTranslations('auth.login');
    const tValidation = useTranslations('auth.validation');
    const router = useRouter();
    const { translateError } = useErrorTranslator();

    // Memoize expensive operations to prevent re-computation on every render
    const loginSchema = useMemo(() => {
        return createValidationSchemas(tValidation).loginSchema;
    }, [tValidation]);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<ILoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const handleFormSubmit = async (data: ILoginFormData) => {
        // Track login attempt
        trackEvent('Login Attempt', {
            email: data.email,
            timestamp: new Date().toISOString(),
            formType: 'login'
        });

        try {
            const { error } = await authService.signIn(data.email, data.password);

            if (error) {
                const translatedError = translateError(error);
                setError('root', { message: translatedError });

                // Track login failure in Sentry
                Sentry.captureException(error, {
                    tags: {
                        operation: 'login',
                        formType: 'login',
                    },
                    extra: {
                        email: data.email,
                        errorMessage: error.message,
                    },
                });

                trackEvent('Login Failed', {
                    email: data.email,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                    formType: 'login'
                });
                return;
            }

            // Track successful login
            trackEvent('Login Success', {
                email: data.email,
                timestamp: new Date().toISOString(),
                formType: 'login',
                login_method: 'email',
                user_agent: navigator.userAgent,
                session_id: getSessionId()
            });

            // Identify user in Mixpanel
            identifyUser(data.email, {
                email: data.email,
                last_login: new Date().toISOString(),
                login_method: 'email'
            });

            // Redirect to profile page
            router.push('/profile');
        } catch (error) {
            // Track login failure in Sentry
            Sentry.captureException(error, {
                tags: {
                    operation: 'login',
                    formType: 'login',
                },
                extra: {
                    email: data.email,
                    errorMessage: error instanceof Error ? error.message : 'Unknown error',
                },
            });

            // Track login failure
            trackEvent('Login Failed', {
                email: data.email,
                error: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
                formType: 'login'
            });
            setError('root', { message: translateError({ message: 'An unexpected error occurred' }) });
        }
    };

    return (
        <Card className="w-full">
            <CardHeader className="flex flex-col gap-3 pb-6">
                <div className="flex flex-col">
                    <h1 className="text-2xl font-bold">{t('title')}</h1>
                    <p className="text-small text-default-500">
                        {t('description')}
                    </p>
                </div>
            </CardHeader>

            <CardBody className="py-0">
                <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
                    <Input
                        type="email"
                        label={t('email')}
                        placeholder={t('emailPlaceholder')}
                        variant="bordered"
                        isInvalid={!!errors.email}
                        errorMessage={errors.email?.message}
                        {...register("email")}
                    />

                    <Input
                        type="password"
                        label={t('password')}
                        placeholder={t('passwordPlaceholder')}
                        variant="bordered"
                        isInvalid={!!errors.password}
                        errorMessage={errors.password?.message}
                        {...register("password")}
                    />

                    {errors.root && (
                        <div className="text-danger text-sm text-center">
                            {errors.root.message}
                        </div>
                    )}

                    <Button
                        type="submit"
                        color="primary"
                        size="lg"
                        isLoading={isSubmitting}
                        className="w-full"
                    >
                        {isSubmitting ? t('signingIn') : t('signIn')}
                    </Button>
                </form>
            </CardBody>

            <CardFooter className="flex flex-col gap-3 pt-6">
                <Divider />
                <p className="text-center text-small">
                    {t('dontHaveAccount')}
                    <Link href="/auth/register" className="text-primary">
                        {t('signUp')}
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
};
