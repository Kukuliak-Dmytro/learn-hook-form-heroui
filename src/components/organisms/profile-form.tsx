"use client";
import { useState } from "react";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/react";
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema, type IProfileFormData } from "@/schemas/validation";
import { useTranslations } from 'next-intl';
export const ProfileForm = () => {
    const [isEditing, setIsEditing] = useState(false);
    const t = useTranslations('auth.profile');
    const { register, handleSubmit, formState: { errors } } = useForm<IProfileFormData>({
        resolver: zodResolver(profileSchema),
    });

    const handleFormSubmit: SubmitHandler<IProfileFormData> = (data) => {
        console.log(data);
        setIsEditing(false);
    };

    const handleEdit = () => setIsEditing(true);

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
                    <div>
                        {!isEditing && <Button color="primary" onPress={handleEdit}>
                            {t('edit')}
                        </Button>}
                        {isEditing && <Button color="secondary" type="submit">{t('save')} </Button>}
                    </div>
                </form>
            </CardBody>
        </Card>
    );
};
