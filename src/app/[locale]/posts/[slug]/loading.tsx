import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";

/**
 * Route-level loading UI for /posts/[slug]
 * 
 * WHY THIS EXISTS:
 * - Shows immediately when navigating to individual post
 * - Provides instant visual feedback
 * - Works with Next.js App Router streaming
 * - Better than waiting for the entire page to load
 */
export default function PostLoading() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="mb-6">
                <div className="h-8 w-24 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
            </div>

            <Card className="shadow-lg">
                <CardHeader className="pb-4">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <div className="h-6 w-16 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-6 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-6 w-24 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>

                    <div className="h-8 w-3/4 bg-gray-200 rounded-lg animate-pulse"></div>
                </CardHeader>

                <CardBody className="pt-0">
                    <div className="space-y-4">
                        <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-3/4 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-2/3 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>
                </CardBody>

                <CardFooter className="pt-6 border-t border-gray-200">
                    <div className="flex justify-between items-center w-full">
                        <div className="h-4 w-32 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-10 w-32 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}