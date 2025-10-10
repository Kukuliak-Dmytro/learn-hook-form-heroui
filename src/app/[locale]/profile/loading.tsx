import { Card, CardHeader, CardBody } from "@heroui/card";
import { Spinner } from "@heroui/spinner";

/**
 * Route-level loading UI for /profile
 * 
 * WHY THIS EXISTS:
 * - Shows immediately when navigating to /profile
 * - Provides instant visual feedback
 * - Works with Next.js App Router streaming
 * - Better than waiting for the entire page to load
 */
export default function ProfileLoading() {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <Card className="min-w-4xl min-h-2xl shadow-lg">
                <CardHeader className="pb-4">
                    <div className="space-y-2">
                        <div className="h-8 w-32 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-48 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>
                </CardHeader>

                <CardBody className="space-y-4">
                    {/* Form fields skeleton - matches actual 2-column grid layout */}
                    <div className="grid gap-2">
                        <div className="grid grid-cols-2 gap-2">
                            {/* First Name field */}
                            <div className="space-y-2">
                                <div className="h-4 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                                <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                            </div>

                            {/* Last Name field */}
                            <div className="space-y-2">
                                <div className="h-4 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                                <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                            </div>

                            {/* Email field - spans both columns */}
                            <div className="col-span-2 space-y-2">
                                <div className="h-4 w-16 bg-gray-200 rounded-lg animate-pulse"></div>
                                <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                            </div>
                        </div>

                        {/* Action buttons skeleton - matches actual button layout */}
                        <div className="flex gap-2">
                            <div className="h-10 w-16 bg-gray-200 rounded-lg animate-pulse"></div>
                            <div className="h-10 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                        </div>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
