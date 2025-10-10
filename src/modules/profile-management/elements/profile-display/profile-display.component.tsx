"use client";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Button } from "@heroui/react";
import { useTranslations } from 'next-intl';
import { Profile } from "@/shared/lib/db/schema";
import { ProfileManagementService } from "../../profile-management.service";
import { PROFILE_MANAGEMENT_CONSTANTS } from "../../profile-management.constant";
import { useRouter } from "@/shared/config/navigation";

interface ProfileDisplayProps {
    profile: Profile;
}

export const ProfileDisplay = ({ profile }: ProfileDisplayProps) => {
    const t = useTranslations('auth.profile');
    const router = useRouter();

    const handleLogout = async () => {
        await ProfileManagementService.handleLogout(profile);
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
                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-gray-700">First Name</label>
                        <p className="text-lg">{profile.firstName}</p>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Last Name</label>
                        <p className="text-lg">{profile.lastName || 'Not provided'}</p>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <p className="text-lg">{profile.email}</p>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Member Since</label>
                        <p className="text-lg">{new Date(profile.createdAt).toLocaleDateString()}</p>
                    </div>
                </div>

                <div className="flex gap-2 mt-6">
                    <Button color="danger" onPress={handleLogout}>
                        Logout
                    </Button>
                </div>
            </CardBody>
        </Card>
    );
};
