"use client";
import { useState } from "react";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from 'next-intl';
import { useRouter } from "@/shared/config/navigation";
import { createProfileValidationSchema } from "../../profile-management.service";
import { ProfileFormData } from "../../profile-management.interface";
import { ProfileManagementService } from "../../profile-management.service";
import { PROFILE_MANAGEMENT_CONSTANTS } from "../../profile-management.constant";
import { Profile } from "@/shared/lib/db/schema";

interface ProfileFormProps {
    initialData: Profile;
}

export const ProfileForm = ({ initialData }: ProfileFormProps) => {
    // Form state management
    const [isEditing, setIsEditing] = useState(false);
    const router = useRouter();
    const t = useTranslations('auth.profile');
    const tValidation = useTranslations('auth.validation');

    // React Hook Form setup with pre-loaded data
    const { register, handleSubmit, formState: { errors }, setError } = useForm<ProfileFormData>({
        resolver: zodResolver(createProfileValidationSchema(tValidation)),
        defaultValues: {
            firstName: initialData.firstName || '',
            lastName: initialData.lastName || '',
            email: initialData.email || '',
        }
    });

    const handleFormSubmit: SubmitHandler<ProfileFormData> = async (data) => {
        const result = await ProfileManagementService.handleProfileUpdate(data, initialData, setError);

        if (result.success) {
            setIsEditing(false); // Exit edit mode on success
        }
    };

    // UI state handlers
    const handleEdit = () => setIsEditing(true);

    const handleLogout = async () => {
        await ProfileManagementService.handleLogout(initialData);
        router.push(PROFILE_MANAGEMENT_CONSTANTS.ROUTES.LOGIN);
    };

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
                        <div className="col-span-2">
                            <Input {...register("email")} variant='bordered' color="primary" placeholder='john@example.com' label={t('email')} type="email"></Input>
                            <p className="text-red-500 text-xs pl-2">{errors.email?.message}</p>
                        </div>
                    </div>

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
