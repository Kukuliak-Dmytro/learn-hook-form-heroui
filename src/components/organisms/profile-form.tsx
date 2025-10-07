"use client";
import { useState, useEffect } from "react";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/react";
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from 'next-intl';
import { authService } from "@/services/auth";
import { profileService } from "@/services/profile";
import { useRouter } from "@/i18n/navigation";
import { createValidationSchemas } from "@/utils/validation";
import { type IProfileFormData } from "@/types";
import { useErrorTranslator } from "@/utils/errorTranslator";
export const ProfileForm = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const t = useTranslations('auth.profile');
    const tValidation = useTranslations('auth.validation');
    const { translateError } = useErrorTranslator();
    const { profileSchema } = createValidationSchemas(tValidation);
    const { register, handleSubmit, formState: { errors }, setValue, setError } = useForm<IProfileFormData>({
        resolver: zodResolver(profileSchema),
    });

    // Load profile data on component mount
    useEffect(() => {
        const loadProfile = async () => {
            try {
                const profile = await profileService.getProfile();
                setValue('firstName', profile.first_name);
                setValue('lastName', profile.last_name || '');
                setValue('email', profile.email);
                setValue('address', profile.address || '');
                setValue('bio', profile.bio || '');
            } catch (error) {
                console.error('Failed to load profile:', error);
                setError('root', { message: translateError({ message: 'Failed to load profile' }) });
            } finally {
                setIsLoading(false);
            }
        };

        loadProfile();
    }, [setValue, setError, translateError]);

    const handleFormSubmit: SubmitHandler<IProfileFormData> = async (data) => {
        try {
            await profileService.updateProfile(data);
            setIsEditing(false);
        } catch (error) {
            setError('root', { message: translateError(error as { message: string }) });
        }
    };

    const handleEdit = () => setIsEditing(true);

    const handleLogout = async () => {
        await authService.signOut();
        router.push('/auth/login');
    };

    if (isLoading) {
        return <div>Loading profile...</div>;
    }

    return (
        <Card className="min-w-4xl min-h-2xl">
            <CardHeader>
                <div>
                    <h1>{t('title')}</h1>
                    <p>{t('description')}</p>
                </div>
            </CardHeader>
            <CardBody>
                <form className="grid gap-2" onSubmit={handleSubmit(handleFormSubmit)}>
                    <div className='grid grid-cols-2 gap-2'>
                        <div>
                            <Input {...register("firstName")} variant='bordered' color="primary" placeholder='John' label={t('firstName')}></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.firstName?.message}</p>
                        </div>
                        <div>
                            <Input {...register("lastName")} variant='bordered' color="primary" placeholder='Doe' label={t('lastName')}></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.lastName?.message}</p>
                        </div>
                        <div><Input {...register("email")} variant='bordered' color="primary" placeholder='johndoe@gmail.com' label={t('email')} type="email"></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.email?.message}</p>
                        </div>
                        <div>
                            <Input {...register("address")} variant='bordered' color="primary" placeholder='123 Main Street' label={t('address')}></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.address?.message}</p>
                        </div>
                    </div>
                    <Textarea {...register("bio")} variant='bordered' color="secondary" label={t('bio')} placeholder="Studied computer science at MIT" isClearable />
                    <p className="text-red-500 text-xs pl-2">{errors.bio?.message}</p>

                    {errors.root && (
                        <div className="text-danger text-sm text-center">
                            {errors.root.message}
                        </div>
                    )}

                    <div className="flex gap-2">
                        {!isEditing && <Button color="primary" onPress={handleEdit}>
                            {t('edit')}
                        </Button>}
                        {isEditing && <Button color="secondary" type="submit">{t('save')} </Button>}
                        <Button color="danger" onPress={handleLogout}>
                            Logout
                        </Button>
                    </div>
                </form>
            </CardBody>
        </Card>
    );
};
