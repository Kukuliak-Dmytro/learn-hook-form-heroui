"use client";

import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import Link from "next/link";
import { Divider } from "@heroui/divider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { loginSchema, type ILoginFormData } from "@/schemas/validation";
import { trackEvent } from "@/lib/mixpanelCLient";

export const LoginForm = () => {
    const t = useTranslations('auth.login');
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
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
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Track successful login
            trackEvent('Login Success', {
                email: data.email,
                timestamp: new Date().toISOString(),
                formType: 'login'
            });

            console.log("Login attempt:", data);
        } catch (error) {
            // Track login failure
            trackEvent('Login Failed', {
                email: data.email,
                error: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
                formType: 'login'
            });
            throw error;
        }
    };

    return (
        <div className="flex items-center justify-center">
            <Card className="w-full max-w-md">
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
        </div>
    );
};
