// Authentication module constants and configurations
export const AUTHENTICATION_CONSTANTS = {
    FORM_VALIDATION: {
        MIN_PASSWORD_LENGTH: 6,
        MIN_NAME_LENGTH: 2,
        MAX_NAME_LENGTH: 255,
    },
    MIXPANEL_EVENTS: {
        LOGIN_ATTEMPT: 'Login Attempt',
        LOGIN_SUCCESS: 'Login Success',
        LOGIN_FAILED: 'Login Failed',
        REGISTRATION_ATTEMPT: 'Registration Attempt',
        USER_REGISTRATION: 'User Registration',
        REGISTRATION_FAILED: 'Registration Failed',
    },
    ROUTES: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        PROFILE: '/profile',
        HOME: '/',
    },
} as const;
