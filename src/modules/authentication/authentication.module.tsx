"use client";

import { AuthenticationModuleProps } from "./authentication.interface";
import { LoginForm } from "./elements/login-form/login-form.component";
import { RegisterForm } from "./elements/register-form/register-form.component";

export const AuthenticationModule = ({ mode }: AuthenticationModuleProps) => {
    return mode === 'login' ? <LoginForm /> : <RegisterForm />;
};
