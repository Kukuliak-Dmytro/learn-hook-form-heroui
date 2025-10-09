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
        <div className="max-w-2xl mx-auto p-6">
            <Card className="shadow-lg">
                <CardHeader className="text-center pb-4">
                    <div className="h-8 w-48 mx-auto bg-gray-200 rounded-lg animate-pulse"></div>
                    <div className="h-4 w-64 mx-auto mt-2 bg-gray-200 rounded-lg animate-pulse"></div>
                </CardHeader>
                <CardBody className="space-y-6">
                    {/* Form fields skeleton */}
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <div className="h-4 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                                <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-4 w-24 bg-gray-200 rounded-lg animate-pulse"></div>
                                <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="h-4 w-16 bg-gray-200 rounded-lg animate-pulse"></div>
                            <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        </div>

                        <div className="space-y-2">
                            <div className="h-4 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                            <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        </div>

                        <div className="space-y-2">
                            <div className="h-4 w-12 bg-gray-200 rounded-lg animate-pulse"></div>
                            <div className="h-20 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        </div>
                    </div>

                    {/* Action buttons skeleton */}
                    <div className="flex justify-end space-x-3 pt-4">
                        <div className="h-10 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-10 w-16 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>
                </CardBody>
            </Card>

            {/* Loading indicator */}
            <div className="flex justify-center items-center mt-8">
                <Spinner size="lg" />
                <span className="ml-3 text-gray-600">Loading profile data...</span>
            </div>
        </div>
    );
}
