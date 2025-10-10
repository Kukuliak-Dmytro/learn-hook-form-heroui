"use client";

import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import Link from "next/link";
import { Divider } from "@heroui/divider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useRouter } from "@/shared/config/navigation";
import { createAuthenticationValidationSchemas } from "../../authentication.service";
import { RegisterFormData } from "../../authentication.interface";
import { AuthenticationService } from "../../authentication.service";
import { AUTHENTICATION_CONSTANTS } from "../../authentication.constant";

export const RegisterForm = () => {
    const t = useTranslations('auth.register');
    const tValidation = useTranslations('auth.validation');
    const router = useRouter();

    const validationSchema = createAuthenticationValidationSchemas(tValidation).registerSchema;

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<RegisterFormData>({
        resolver: zodResolver(validationSchema),
    });

    const handleFormSubmit = async (data: RegisterFormData) => {
        const success = await AuthenticationService.handleRegister(data, setError);

        if (success) {
            router.push(AUTHENTICATION_CONSTANTS.ROUTES.HOME);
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
                    <Link href={AUTHENTICATION_CONSTANTS.ROUTES.LOGIN} className="text-primary">
                        {t('signIn')}
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
};
