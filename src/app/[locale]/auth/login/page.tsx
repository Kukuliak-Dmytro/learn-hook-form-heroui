"use client";

import dynamic from "next/dynamic";
import LoginLoading from "./loading";

// Lazy load the heavy form component
const LoginForm = dynamic(() => import("@/components/organisms/login-form").then(mod => ({ default: mod.LoginForm })), {
    loading: () => <LoginLoading />,
    ssr: false // Disable SSR for this component
});

export default function LoginPage() {
    return <LoginForm />;
}
