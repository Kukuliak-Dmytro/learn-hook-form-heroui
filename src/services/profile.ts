import { createClient } from '@/utils/supabase/client'
import { type IProfileFormData, type IProfile, profileTableSchema } from '@/types/profile'

export const profileService = {
    async getProfile(): Promise<IProfile> {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            throw new Error('User not authenticated')
        }

        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single()

        if (error) {
            throw error
        }

        // Validate the data against our schema
        return profileTableSchema.parse(data)
    },

    async updateProfile(profileData: IProfileFormData): Promise<IProfile> {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            throw new Error('User not authenticated')
        }

        const { data, error } = await supabase
            .from('profiles')
            .update({
                first_name: profileData.firstName,
                last_name: profileData.lastName,
                email: profileData.email,
                address: profileData.address,
                bio: profileData.bio,
                updated_at: new Date().toISOString()
            })
            .eq('id', user.id)
            .select()
            .single()

        if (error) {
            throw error
        }

        // Validate the data against our schema
        return profileTableSchema.parse(data)
    },

    async createProfile(profileData: Partial<IProfileFormData>): Promise<IProfile> {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            throw new Error('User not authenticated')
        }

        const { data, error } = await supabase
            .from('profiles')
            .insert({
                id: user.id,
                first_name: profileData.firstName || '',
                last_name: profileData.lastName || '',
                email: user.email || '',
                address: profileData.address || '',
                bio: profileData.bio || ''
            })
            .select()
            .single()

        if (error) {
            throw error
        }

        // Validate the data against our schema
        return profileTableSchema.parse(data)
    }
}
