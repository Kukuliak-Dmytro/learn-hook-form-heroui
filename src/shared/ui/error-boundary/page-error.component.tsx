"use client";

import { Card, CardHeader, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Alert } from "@heroui/alert";

interface PageErrorProps {
    title?: string;
    message?: string;
    onRetry?: () => void;
    onGoHome?: () => void;
    showGoHome?: boolean;
}

export const PageError = ({
    title = "Something went wrong",
    message = "An unexpected error occurred. Please try again.",
    onRetry,
    onGoHome,
    showGoHome = true
}: PageErrorProps) => {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="max-w-md w-full shadow-lg">
                <CardHeader className="text-center pb-4">
                    <h2 className="text-2xl font-bold text-danger">{title}</h2>
                </CardHeader>
                <CardBody className="space-y-4">
                    <Alert color="danger" variant="flat">
                        {message}
                    </Alert>

                    <div className="flex flex-col gap-3">
                        {onRetry && (
                            <Button
                                color="primary"
                                variant="solid"
                                onClick={onRetry}
                                className="w-full"
                            >
                                Try again
                            </Button>
                        )}
                        {showGoHome && onGoHome && (
                            <Button
                                color="default"
                                variant="bordered"
                                onClick={onGoHome}
                                className="w-full"
                            >
                                Go to Home
                            </Button>
                        )}
                    </div>
                </CardBody>
            </Card>
        </div>
    );
};
