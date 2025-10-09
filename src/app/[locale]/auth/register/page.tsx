"use client";

import dynamic from "next/dynamic";
import RegisterLoading from "./loading";

// Lazy load the heavy form component
const RegisterForm = dynamic(() => import("@/components/organisms/register-form").then(mod => ({ default: mod.RegisterForm })), {
    loading: () => <RegisterLoading />,
    ssr: false // Disable SSR for this component
});

export default function RegisterPage() {
    return <RegisterForm />;
}
