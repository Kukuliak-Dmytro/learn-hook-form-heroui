import { createClient } from '@/utils/supabase/server'
import { profileTableSchema } from '@/types/profile'
import { identifyUser, setDistinctId } from './mixpanelCLient'

export interface CurrentUser {
    id: string
    email: string
    firstName: string
    lastName?: string | null
    isAuthenticated: boolean
}

/**
 * Gets the current authenticated user from Supabase
 * Returns null if user is not authenticated
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return null
        }

        // Try to get profile data
        const { data: profileData } = await supabase
            .from('profiles')
            .select('first_name, last_name')
            .eq('id', user.id)
            .single()

        // If profile exists, use it; otherwise fall back to user metadata
        const firstName = profileData?.first_name || user.user_metadata?.first_name || 'User'
        const lastName = profileData?.last_name || user.user_metadata?.last_name || null

        const currentUser = {
            id: user.id,
            email: user.email || '',
            firstName,
            lastName,
            isAuthenticated: true
        }

        // Set Supabase ID as distinct ID in Mixpanel (only on client side)
        if (typeof window !== 'undefined') {
            setDistinctId(user.id)

            // Identify user in Mixpanel with properties
            identifyUser(user.id, {
                email: user.email,
                first_name: firstName,
                last_name: lastName,
                supabase_user_id: user.id
            })
        }

        return currentUser
    } catch (error) {
        console.error('Error getting current user:', error)
        return null
    }
}

