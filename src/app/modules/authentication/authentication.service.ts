import { z } from "zod";
import { authAPI } from "@/entities/api/auth";
import { trackEvent, identifyUser, getSessionId } from "@/shared/lib/mixpanelCLient";
import { AUTHENTICATION_CONSTANTS } from "./authentication.constant";
import { LoginFormData, RegisterFormData } from "./authentication.interface";
import * as Sentry from '@sentry/nextjs';

// Error translation service for authentication
const translateError = (error: { message: string }): string => {
    // Simple error translation - in a real app, this would be more sophisticated
    const errorMap: Record<string, string> = {
        'Invalid login credentials': 'Invalid email or password',
        'User already registered': 'An account with this email already exists',
        'Password should be at least 6 characters': 'Password must be at least 6 characters',
    };

    return errorMap[error.message] || error.message;
};

// Validation schemas factory
export const createAuthenticationValidationSchemas = (t: (key: string) => string) => {
    const registerSchema = z.object({
        name: z.string().min(AUTHENTICATION_CONSTANTS.FORM_VALIDATION.MIN_NAME_LENGTH, t('nameMinLength')),
        email: z.string().email(t('email')),
        password: z.string().min(AUTHENTICATION_CONSTANTS.FORM_VALIDATION.MIN_PASSWORD_LENGTH, t('passwordMinLength')),
        confirmPassword: z.string(),
    }).refine((data) => data.password === data.confirmPassword, {
        message: t('passwordMismatch'),
        path: ["confirmPassword"],
    });

    const loginSchema = z.object({
        email: z.string().email(t('email')),
        password: z.string().min(AUTHENTICATION_CONSTANTS.FORM_VALIDATION.MIN_PASSWORD_LENGTH, t('passwordMinLength')),
    });

    return {
        registerSchema,
        loginSchema,
    };
};

// Authentication business logic service
export class AuthenticationService {
    static async handleLogin(
        data: LoginFormData,
        setError: (field: 'root', error: { message: string }) => void
    ) {
        const eventName = AUTHENTICATION_CONSTANTS.MIXPANEL_EVENTS.LOGIN_ATTEMPT;

        // Track form attempt
        trackEvent(eventName, {
            email: data.email,
            timestamp: new Date().toISOString(),
            formType: 'login'
        });

        try {
            const result = await authAPI.signIn(data.email, data.password);

            if (result.error) {
                const translatedError = translateError(result.error);
                setError('root', { message: translatedError });

                // Track failure in Sentry
                Sentry.captureException(result.error, {
                    tags: {
                        operation: 'login',
                        formType: 'login',
                    },
                    extra: {
                        email: data.email,
                        errorMessage: result.error.message,
                    },
                });

                trackEvent(AUTHENTICATION_CONSTANTS.MIXPANEL_EVENTS.LOGIN_FAILED, {
                    email: data.email,
                    error: result.error.message,
                    timestamp: new Date().toISOString(),
                    formType: 'login'
                });
                return false;
            }

            // Track successful login
            trackEvent(AUTHENTICATION_CONSTANTS.MIXPANEL_EVENTS.LOGIN_SUCCESS, {
                email: data.email,
                timestamp: new Date().toISOString(),
                login_method: 'email',
                user_agent: navigator.userAgent,
                session_id: getSessionId(),
                formType: 'login'
            });

            // Identify user in Mixpanel
            identifyUser(data.email, {
                email: data.email,
                last_login: new Date().toISOString(),
                login_method: 'email'
            });

            return true;
        } catch (error) {
            // Track failure in Sentry
            Sentry.captureException(error, {
                tags: {
                    operation: 'login',
                    formType: 'login',
                },
                extra: {
                    email: data.email,
                    errorMessage: error instanceof Error ? error.message : 'Unknown error',
                },
            });

            // Track failure
            trackEvent(AUTHENTICATION_CONSTANTS.MIXPANEL_EVENTS.LOGIN_FAILED, {
                email: data.email,
                error: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
                formType: 'login'
            });

            setError('root', { message: translateError({ message: 'An unexpected error occurred' }) });
            return false;
        }
    }

    static async handleRegister(
        data: RegisterFormData,
        setError: (field: 'root', error: { message: string }) => void
    ) {
        const eventName = AUTHENTICATION_CONSTANTS.MIXPANEL_EVENTS.REGISTRATION_ATTEMPT;

        // Track form attempt
        trackEvent(eventName, {
            email: data.email,
            name: data.name,
            timestamp: new Date().toISOString(),
            formType: 'registration'
        });

        try {
            const result = await authAPI.signUp(data.email, data.password, data.name);

            if (result.error) {
                const translatedError = translateError(result.error);
                setError('root', { message: translatedError });

                // Track failure in Sentry
                Sentry.captureException(result.error, {
                    tags: {
                        operation: 'register',
                        formType: 'registration',
                    },
                    extra: {
                        email: data.email,
                        name: data.name,
                        errorMessage: result.error.message,
                    },
                });

                trackEvent(AUTHENTICATION_CONSTANTS.MIXPANEL_EVENTS.REGISTRATION_FAILED, {
                    email: data.email,
                    name: data.name,
                    error: result.error.message,
                    timestamp: new Date().toISOString(),
                    formType: 'registration'
                });
                return false;
            }

            // Track successful registration
            trackEvent(AUTHENTICATION_CONSTANTS.MIXPANEL_EVENTS.USER_REGISTRATION, {
                email: data.email,
                name: data.name,
                timestamp: new Date().toISOString(),
                registration_method: 'email',
                user_agent: navigator.userAgent,
                referrer: document.referrer,
                formType: 'registration'
            });

            return true;
        } catch (error) {
            // Track failure in Sentry
            Sentry.captureException(error, {
                tags: {
                    operation: 'register',
                    formType: 'registration',
                },
                extra: {
                    email: data.email,
                    name: data.name,
                    errorMessage: error instanceof Error ? error.message : 'Unknown error',
                },
            });

            // Track failure
            trackEvent(AUTHENTICATION_CONSTANTS.MIXPANEL_EVENTS.REGISTRATION_FAILED, {
                email: data.email,
                name: data.name,
                error: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
                formType: 'registration'
            });

            setError('root', { message: translateError({ message: 'An unexpected error occurred' }) });
            return false;
        }
    }
}
