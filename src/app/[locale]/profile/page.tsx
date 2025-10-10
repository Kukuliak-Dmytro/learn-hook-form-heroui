"use client";

import { useEffect, useState } from "react";
import { ProfileManagementModule } from "@/modules/profile-management";
import { Profile } from "@/shared/lib/db/schema";

export default function ProfilePage() {
    const [profile, setProfile] = useState<Profile | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch('/api/profiles');
                if (!response.ok) {
                    throw new Error(`Failed to fetch profile: ${response.statusText}`);
                }
                const profileData = await response.json();
                setProfile(profileData);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load profile');
            }
        };

        fetchProfile();
    }, []);

    if (error) {
        throw new Error(error); // Let error boundary handle this
    }

    if (!profile) {
        return null; // Let loading.tsx handle the loading state
    }

    return <ProfileManagementModule initialData={profile} />;
}