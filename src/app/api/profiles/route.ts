import { NextRequest, NextResponse } from 'next/server';
import { insertProfile } from '@/db/queries/profile/insert';
import { selectProfile } from '@/db/queries/profile/select';
import { Profile } from '@/db/schema';
import { createClient } from '@/utils/supabase/server';

// GET /api/profiles - Get current user's profile
export async function GET() {
    try {
        const supabase = await createClient();

        // Get the current user from Supabase session
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const profile = await selectProfile(user.id);

        if (!profile) {
            return NextResponse.json(
                { error: 'Profile not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(profile);
    } catch (error) {
        console.error('Error fetching profile:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

// POST /api/profiles - Create or update current user's profile
export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();

        // Get the current user from Supabase session
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const body: Omit<Profile, 'id' | 'createdAt' | 'updatedAt'> = await request.json();

        // Add server-side validation here
        if (!body.firstName || !body.email) {
            return NextResponse.json(
                { error: 'First name and email are required' },
                { status: 400 }
            );
        }

        // Associate the profile with the authenticated user
        const profileData = {
            ...body,
            id: user.id
        };

        const profile = await insertProfile(profileData);
        return NextResponse.json(profile, { status: 201 });
    } catch (error) {
        console.error('Error creating profile:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
