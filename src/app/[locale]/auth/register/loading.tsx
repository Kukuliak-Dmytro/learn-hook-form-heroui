import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Divider } from "@heroui/divider";

/**
 * Loading state for register page
 * 
 * WHY THIS EXISTS:
 * - Shows immediately when navigating to /auth/register
 * - Provides instant visual feedback
 * - Prevents the 2-3 second blank screen
 */
export default function RegisterLoading() {
    return (
        <Card className="w-full">
            <CardHeader className="flex flex-col gap-3 pb-6">
                <div className="flex flex-col">
                    <div className="h-8 w-40 bg-gray-200 rounded-lg animate-pulse"></div>
                    <div className="h-4 w-56 bg-gray-200 rounded-lg animate-pulse mt-2"></div>
                </div>
            </CardHeader>

            <CardBody className="py-0">
                <div className="flex flex-col gap-4">
                    <div className="space-y-2">
                        <div className="h-4 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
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
                        <div className="h-4 w-28 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>

                    <div className="h-12 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                </div>
            </CardBody>

            <CardFooter className="flex flex-col gap-3 pt-6">
                <Divider />
                <div className="flex justify-center">
                    <div className="h-4 w-52 bg-gray-200 rounded-lg animate-pulse"></div>
                </div>
            </CardFooter>
        </Card>
    );
}
