// Authentication module local types and interfaces
export interface AuthenticationFormData {
    email: string;
    password: string;
    name?: string;
    confirmPassword?: string;
}

export interface LoginFormData {
    email: string;
    password: string;
}

export interface RegisterFormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface AuthenticationFormErrors {
    name?: { message?: string };
    email?: { message?: string };
    password?: { message?: string };
    confirmPassword?: { message?: string };
    root?: { message?: string };
}

export type AuthenticationMode = 'login' | 'register';

export interface AuthenticationModuleProps {
    mode: AuthenticationMode;
}
