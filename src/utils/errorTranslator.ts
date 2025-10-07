import { useTranslations } from 'next-intl';

export const useErrorTranslator = () => {
    const t = useTranslations('auth.errors');

    const translateError = (error: { message?: string }): string => {
        if (!error?.message) {
            return t('unexpectedError');
        }

        const message = error.message.toLowerCase();

        // Map Supabase error messages to translation keys
        if (message.includes('invalid login credentials') ||
            message.includes('invalid credentials') ||
            message.includes('email not confirmed')) {
            return t('invalidCredentials');
        }

        if (message.includes('user already registered') ||
            message.includes('email already registered') ||
            message.includes('duplicate key')) {
            return t('emailAlreadyRegistered');
        }

        if (message.includes('password should be at least') ||
            message.includes('weak password') ||
            message.includes('password too weak')) {
            return t('weakPassword');
        }

        if (message.includes('invalid email') ||
            message.includes('email format')) {
            return t('invalidEmail');
        }

        if (message.includes('user not found') ||
            message.includes('no user found')) {
            return t('userNotFound');
        }

        if (message.includes('too many requests') ||
            message.includes('rate limit') ||
            message.includes('too many attempts')) {
            return t('tooManyRequests');
        }

        if (message.includes('network') ||
            message.includes('connection') ||
            message.includes('fetch')) {
            return t('networkError');
        }

        // Fallback to original error message if no translation found
        return error.message;
    };

    return { translateError };
};
