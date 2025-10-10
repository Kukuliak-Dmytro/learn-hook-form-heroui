import { createClient } from '@/shared/lib/supabase/client'
import * as Sentry from '@sentry/nextjs'

export const authAPI = {
    async signUp(email: string, password: string, name?: string) {
        try {
            const supabase = createClient()
            const result = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        first_name: name || '',
                        last_name: '',
                    }
                }
            })

            // Track successful registration
            if (result.data.user && !result.error) {
                Sentry.addBreadcrumb({
                    message: 'User registered successfully',
                    category: 'auth',
                    level: 'info',
                })
            }

            return result
        } catch (error) {
            // Track registration errors
            Sentry.captureException(error, {
                tags: {
                    operation: 'signUp',
                },
                extra: {
                    email,
                },
            })
            throw error
        }
    },

    async signIn(email: string, password: string) {
        try {
            const supabase = createClient()
            const result = await supabase.auth.signInWithPassword({ email, password })

            // Track successful login and set user context
            if (result.data.user && !result.error) {
                Sentry.setUser({
                    id: result.data.user.id,
                    email: result.data.user.email,
                })
                Sentry.addBreadcrumb({
                    message: 'User signed in successfully',
                    category: 'auth',
                    level: 'info',
                })
            }

            return result
        } catch (error) {
            // Track authentication errors
            Sentry.captureException(error, {
                tags: {
                    operation: 'signIn',
                },
                extra: {
                    email,
                },
            })
            throw error
        }
    },

    async signOut() {
        try {
            const supabase = createClient()
            const result = await supabase.auth.signOut()

            // Track logout and clear user context
            Sentry.addBreadcrumb({
                message: 'User signed out',
                category: 'auth',
                level: 'info',
            })
            Sentry.setUser(null)

            return result
        } catch (error) {
            // Track logout errors
            Sentry.captureException(error, {
                tags: {
                    operation: 'signOut',
                },
            })
            throw error
        }
    },

    async getUser() {
        try {
            const supabase = createClient()
            const { data: { user } } = await supabase.auth.getUser()
            return user
        } catch (error) {
            // Track user retrieval errors
            Sentry.captureException(error, {
                tags: {
                    operation: 'getUser',
                },
            })
            throw error
        }
    }
}
