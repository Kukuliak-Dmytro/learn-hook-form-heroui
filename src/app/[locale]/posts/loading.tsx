import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";

/**
 * Route-level loading UI for /posts
 * 
 * WHY THIS EXISTS:
 * - Shows immediately when navigating to /posts
 * - Provides instant visual feedback
 * - Works with Next.js App Router streaming
 * - Better than waiting for the entire page to load
 */
export default function PostsLoading() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <div className="h-8 w-32 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
                <div className="h-4 w-64 bg-gray-200 rounded-lg animate-pulse"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
                    <Card key={index} className="shadow-lg">
                        <CardHeader className="pb-3">
                            <div className="h-6 w-3/4 bg-gray-200 rounded-lg animate-pulse"></div>
                        </CardHeader>

                        <CardBody className="pt-0 space-y-3">
                            <div className="space-y-2">
                                <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                                <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                                <div className="h-4 w-2/3 bg-gray-200 rounded-lg animate-pulse"></div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <div className="h-6 w-16 bg-gray-200 rounded-lg animate-pulse"></div>
                                <div className="h-6 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                            </div>
                        </CardBody>

                        <CardFooter className="pt-0">
                            <div className="h-10 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}