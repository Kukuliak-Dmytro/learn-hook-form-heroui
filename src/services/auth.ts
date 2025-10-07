import { createClient } from '@/utils/supabase/client'

export const authService = {
    async signUp(email: string, password: string) {
        const supabase = createClient()
        return await supabase.auth.signUp({ email, password })
    },

    async signIn(email: string, password: string) {
        const supabase = createClient()
        return await supabase.auth.signInWithPassword({ email, password })
    },

    async signOut() {
        const supabase = createClient()
        return await supabase.auth.signOut()
    },

    async getUser() {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        return user
    }
}
