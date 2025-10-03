"use client";

import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import Link from "next/link";
import { Divider } from "@heroui/divider";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type IRegisterFormData } from "@/schemas/validation";

export const RegisterForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<IRegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const handleFormSubmit = async (data: IRegisterFormData) => {
        // Simulate API call and 
        await new Promise((resolve) => setTimeout(resolve, 1000));
        console.log("Registration attempt:", {
            name: data.name,
            email: data.email,
            password: data.password,
        });
    };

    return (
        <div className="flex items-center justify-center ">
            <Card className="w-full max-w-md">
                <CardHeader className="flex flex-col gap-3 pb-6">
                    <div className="flex flex-col">
                        <h1 className="text-2xl font-bold">Create Account</h1>
                        <p className="text-small text-default-500">
                            Join us today and get started
                        </p>
                    </div>
                </CardHeader>

                <CardBody className="py-0">
                    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
                        <Input
                            type="text"
                            label="Full Name"
                            placeholder="Enter your full name"
                            variant="bordered"
                            isInvalid={!!errors.name}
                            errorMessage={errors.name?.message}
                            {...register("name")}
                        />

                        <Input
                            type="email"
                            label="Email"
                            placeholder="Enter your email"
                            variant="bordered"
                            isInvalid={!!errors.email}
                            errorMessage={errors.email?.message}
                            {...register("email")}
                        />

                        <Input
                            type="password"
                            label="Password"
                            placeholder="Create a password"
                            variant="bordered"
                            isInvalid={!!errors.password}
                            errorMessage={errors.password?.message}
                            {...register("password")}
                        />

                        <Input
                            type="password"
                            label="Confirm Password"
                            placeholder="Confirm your password"
                            variant="bordered"
                            isInvalid={!!errors.confirmPassword}
                            errorMessage={errors.confirmPassword?.message}
                            {...register("confirmPassword")}
                        />

                        <Button
                            type="submit"
                            color="success"
                            size="lg"
                            isLoading={isSubmitting}
                            className="w-full"
                        >
                            {isSubmitting ? "Creating Account..." : "Create Account"}
                        </Button>
                    </form>
                </CardBody>

                <CardFooter className="flex flex-col gap-3 pt-6">
                    <Divider />
                    <p className="text-center text-small">
                        Already have an account?{" "}
                        <Link href="/login" className="text-primary">
                            Sign in
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
};
