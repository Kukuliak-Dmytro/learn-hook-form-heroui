"use client";

import { ProfileManagementModuleProps } from "./profile-management.interface";
import { ProfileForm } from "./elements/profile-form/profile-form.component";

export const ProfileManagementModule = ({ initialData }: ProfileManagementModuleProps) => {
    if (!initialData) {
        return <div>Loading profile...</div>;
    }

    return <ProfileForm initialData={initialData} />;
};
