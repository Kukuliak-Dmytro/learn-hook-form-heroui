// Profile management module constants and configurations
export const PROFILE_MANAGEMENT_CONSTANTS = {
    FORM_VALIDATION: {
        MIN_FIRST_NAME_LENGTH: 4,
        MAX_FIRST_NAME_LENGTH: 255,
        MAX_LAST_NAME_LENGTH: 255,
    },
    MIXPANEL_EVENTS: {
        PROFILE_UPDATE_ATTEMPT: 'Profile Update Attempt',
        PROFILE_UPDATED: 'Profile Updated',
        PROFILE_UPDATE_FAILED: 'Profile Update Failed',
        USER_LOGOUT: 'User Logout',
    },
    ROUTES: {
        LOGIN: '/auth/login',
        PROFILE: '/profile',
    },
} as const;
