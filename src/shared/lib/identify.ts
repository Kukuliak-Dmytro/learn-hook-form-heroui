import type { Attributes } from '@flags-sdk/growthbook';
import type { Identify } from 'flags';
import { dedupe } from 'flags/next';
import { createClient } from '@/shared/lib/supabase/server';
export const identify = dedupe(async () => {
    // Your own logic to identify the user
    const supabase = await createClient();
    const user = await supabase.auth.getUser();

    if (!user.data.user) {
        // For unauthenticated users, return null to let GrowthBook use device-based ID
        // This ensures consistent behavior across sessions
        return null;
    }

    // For authenticated users, use Supabase user ID
    return {
        "id": user.data.user.id,
        "email": user.data.user.email,
        "authenticated": true
    };
}) satisfies Identify<Attributes>;