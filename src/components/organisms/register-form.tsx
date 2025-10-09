"use client";

import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import Link from "next/link";
import { Divider } from "@heroui/divider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { trackEvent } from "@/lib/mixpanelCLient";
import { authService } from "@/services/auth";
import { useRouter } from "@/i18n/navigation";
import { useErrorTranslator } from "@/utils/errorTranslator";
import { createValidationSchemas } from "@/utils/validation";
import { type IRegisterFormData } from "@/types";
import * as Sentry from '@sentry/nextjs';
import { useMemo } from "react";

export const RegisterForm = () => {
    const t = useTranslations('auth.register');
    const tValidation = useTranslations('auth.validation');
    const router = useRouter();
    const { translateError } = useErrorTranslator();

    // Memoize expensive operations to prevent re-computation on every render
    const registerSchema = useMemo(() => {
        return createValidationSchemas(tValidation).registerSchema;
    }, [tValidation]);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<IRegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const handleFormSubmit = async (data: IRegisterFormData) => {
        // Track registration attempt
        trackEvent('Registration Attempt', {
            email: data.email,
            name: data.name,
            timestamp: new Date().toISOString(),
            formType: 'registration'
        });

        try {
            const { error } = await authService.signUp(data.email, data.password, data.name);

            if (error) {
                const translatedError = translateError(error);
                setError('root', { message: translatedError });

                // Track registration failure in Sentry
                Sentry.captureException(error, {
                    tags: {
                        operation: 'registration',
                        formType: 'registration',
                    },
                    extra: {
                        email: data.email,
                        name: data.name,
                        errorMessage: error.message,
                    },
                });

                // Track registration failure
                trackEvent('Registration Failed', {
                    email: data.email,
                    name: data.name,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                    formType: 'registration'
                });
                return;
            }

            // Track successful registration
            trackEvent('User Registration', {
                email: data.email,
                name: data.name,
                timestamp: new Date().toISOString(),
                registration_method: 'email',
                user_agent: navigator.userAgent,
                referrer: document.referrer
            });

            // Registration successful - redirect to home
            router.push('/');
        } catch (error) {
            // Track registration failure in Sentry
            Sentry.captureException(error, {
                tags: {
                    operation: 'registration',
                    formType: 'registration',
                },
                extra: {
                    email: data.email,
                    name: data.name,
                    errorMessage: error instanceof Error ? error.message : 'Unknown error',
                },
            });

            // Track registration failure
            trackEvent('Registration Failed', {
                email: data.email,
                name: data.name,
                error: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
                formType: 'registration'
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
                        type="text"
                        label={t('name')}
                        placeholder={t('namePlaceholder')}
                        variant="bordered"
                        isInvalid={!!errors.name}
                        errorMessage={errors.name?.message}
                        {...register("name")}
                    />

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

                    <Input
                        type="password"
                        label={t('confirmPassword')}
                        placeholder={t('confirmPasswordPlaceholder')}
                        variant="bordered"
                        isInvalid={!!errors.confirmPassword}
                        errorMessage={errors.confirmPassword?.message}
                        {...register("confirmPassword")}
                    />

                    {errors.root && (
                        <div className="text-danger text-sm text-center">
                            {errors.root.message}
                        </div>
                    )}

                    <Button
                        type="submit"
                        color="success"
                        size="lg"
                        isLoading={isSubmitting}
                        className="w-full"
                    >
                        {isSubmitting ? t('creatingAccount') : t('createAccount')}
                    </Button>
                </form>
            </CardBody>

            <CardFooter className="flex flex-col gap-3 pt-6">
                <Divider />
                <p className="text-center text-small">
                    {t('alreadyHaveAccount')}
                    <Link href="/auth/login" className="text-primary">
                        {t('signIn')}
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
};
