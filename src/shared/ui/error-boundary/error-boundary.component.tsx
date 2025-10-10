"use client";

import { Card, CardHeader, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Alert } from "@heroui/alert";

interface ErrorBoundaryProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export const ErrorBoundary = ({ error, reset }: ErrorBoundaryProps) => {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="max-w-md w-full shadow-lg">
                <CardHeader className="text-center pb-4">
                    <h2 className="text-2xl font-bold text-danger">Something went wrong!</h2>
                </CardHeader>
                <CardBody className="space-y-4">
                    <Alert color="danger" variant="flat">
                        {error.message || "An unexpected error occurred. Please try again."}
                    </Alert>

                    <div className="flex flex-col gap-3">
                        <Button
                            color="primary"
                            variant="solid"
                            onClick={reset}
                            className="w-full"
                        >
                            Try again
                        </Button>
                        <Button
                            color="default"
                            variant="bordered"
                            onClick={() => window.location.href = '/'}
                            className="w-full"
                        >
                            Go to Home
                        </Button>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
};
