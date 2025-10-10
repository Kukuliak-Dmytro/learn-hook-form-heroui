"use client";

import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import Link from "next/link";
import { Divider } from "@heroui/divider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { trackEvent, identifyUser, getSessionId } from "@/shared/lib/mixpanelCLient";
import { authAPI } from "@/entities/api/auth";
import { useRouter } from "@/shared/config/navigation";
import { useErrorTranslator } from "@/shared/lib/errorTranslator";
import { createValidationSchemas } from "@/shared/lib/validation";
import { type ILoginFormData, type IRegisterFormData } from "@/entities/models";

// Union type for form data
type AuthFormData = ILoginFormData | IRegisterFormData;

// Type for form errors
type AuthFormErrors = {
    name?: { message?: string };
    email?: { message?: string };
    password?: { message?: string };
    confirmPassword?: { message?: string };
    root?: { message?: string };
};
import * as Sentry from '@sentry/nextjs';
import { useMemo } from "react";

interface AuthFormProps {
    mode: 'login' | 'register';
}

export const AuthForm = ({ mode }: AuthFormProps) => {
    const t = useTranslations(`auth.${mode}`);
    const tValidation = useTranslations('auth.validation');
    const router = useRouter();
    const { translateError } = useErrorTranslator();

    // Memoize expensive operations to prevent re-computation on every render
    const validationSchema = useMemo(() => {
        const schemas = createValidationSchemas(tValidation);
        return mode === 'login' ? schemas.loginSchema : schemas.registerSchema;
    }, [tValidation, mode]);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<AuthFormData>({
        resolver: zodResolver(validationSchema),
    });

    const handleFormSubmit = async (data: AuthFormData) => {
        const eventName = mode === 'login' ? 'Login Attempt' : 'Registration Attempt';
        const formType = mode === 'login' ? 'login' : 'registration';

        // Track form attempt
        trackEvent(eventName, {
            email: data.email,
            ...(mode === 'register' && 'name' in data ? { name: data.name } : {}),
            timestamp: new Date().toISOString(),
            formType
        });

        try {
            let result;
            if (mode === 'login') {
                result = await authAPI.signIn(data.email, data.password);
            } else {
                const registerData = data as IRegisterFormData;
                result = await authAPI.signUp(registerData.email, registerData.password, registerData.name);
            }

            if (result.error) {
                const translatedError = translateError(result.error);
                setError('root', { message: translatedError });

                // Track failure in Sentry
                Sentry.captureException(result.error, {
                    tags: {
                        operation: mode,
                        formType,
                    },
                    extra: {
                        email: data.email,
                        errorMessage: result.error.message,
                    },
                });

                const failureEvent = mode === 'login' ? 'Login Failed' : 'Registration Failed';
                trackEvent(failureEvent, {
                    email: data.email,
                    ...(mode === 'register' && 'name' in data ? { name: data.name } : {}),
                    error: result.error.message,
                    timestamp: new Date().toISOString(),
                    formType
                });
                return;
            }

            // Track successful action
            const successEvent = mode === 'login' ? 'Login Success' : 'User Registration';
            trackEvent(successEvent, {
                email: data.email,
                ...(mode === 'register' && 'name' in data ? { name: data.name } : {}),
                timestamp: new Date().toISOString(),
                ...(mode === 'login' ? {
                    login_method: 'email',
                    user_agent: navigator.userAgent,
                    session_id: getSessionId()
                } : {
                    registration_method: 'email',
                    user_agent: navigator.userAgent,
                    referrer: document.referrer
                }),
                formType
            });

            // Identify user in Mixpanel (for login)
            if (mode === 'login') {
                identifyUser(data.email, {
                    email: data.email,
                    last_login: new Date().toISOString(),
                    login_method: 'email'
                });
            }

            // Redirect
            if (mode === 'login') {
                router.push('/profile');
            } else {
                router.push('/');
            }
        } catch (error) {
            // Track failure in Sentry
            Sentry.captureException(error, {
                tags: {
                    operation: mode,
                    formType,
                },
                extra: {
                    email: data.email,
                    ...(mode === 'register' && 'name' in data ? { name: data.name } : {}),
                    errorMessage: error instanceof Error ? error.message : 'Unknown error',
                },
            });

            // Track failure
            const failureEvent = mode === 'login' ? 'Login Failed' : 'Registration Failed';
            trackEvent(failureEvent, {
                email: data.email,
                ...(mode === 'register' && 'name' in data ? { name: data.name } : {}),
                error: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
                formType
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
                    {mode === 'register' && (
                        <Input
                            type="text"
                            label={t('name')}
                            placeholder={t('namePlaceholder')}
                            variant="bordered"
                            isInvalid={!!(errors as AuthFormErrors).name}
                            errorMessage={(errors as AuthFormErrors).name?.message}
                            {...register("name" as keyof AuthFormData)}
                        />
                    )}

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

                    {mode === 'register' && (
                        <Input
                            type="password"
                            label={t('confirmPassword')}
                            placeholder={t('confirmPasswordPlaceholder')}
                            variant="bordered"
                            isInvalid={!!(errors as AuthFormErrors).confirmPassword}
                            errorMessage={(errors as AuthFormErrors).confirmPassword?.message}
                            {...register("confirmPassword" as keyof AuthFormData)}
                        />
                    )}

                    {errors.root && (
                        <div className="text-danger text-sm text-center">
                            {errors.root.message}
                        </div>
                    )}

                    <Button
                        type="submit"
                        color={mode === 'login' ? 'primary' : 'success'}
                        size="lg"
                        isLoading={isSubmitting}
                        className="w-full"
                    >
                        {isSubmitting ? t(mode === 'login' ? 'signingIn' : 'creatingAccount') : t(mode === 'login' ? 'signIn' : 'createAccount')}
                    </Button>
                </form>
            </CardBody>

            <CardFooter className="flex flex-col gap-3 pt-6">
                <Divider />
                <p className="text-center text-small">
                    {t(mode === 'login' ? 'dontHaveAccount' : 'alreadyHaveAccount')}
                    <Link href={`/auth/${mode === 'login' ? 'register' : 'login'}`} className="text-primary">
                        {t(mode === 'login' ? 'signUp' : 'signIn')}
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
};
