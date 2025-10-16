import { Card, CardHeader, CardBody } from "@heroui/card";

export default function PostLoading() {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6">
                <div className="h-10 w-32 bg-gray-200 rounded-lg animate-pulse"></div>
            </div>

            <Card className="shadow-xl">
                <CardHeader className="pb-3">
                    <div className="w-full space-y-4">
                        <div className="h-8 w-3/4 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="flex gap-2">
                            <div className="h-6 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                            <div className="h-6 w-24 bg-gray-200 rounded-lg animate-pulse"></div>
                        </div>
                    </div>
                </CardHeader>

                <CardBody className="pt-6">
                    <div className="space-y-3">
                        <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-5/6 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-4/5 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}


