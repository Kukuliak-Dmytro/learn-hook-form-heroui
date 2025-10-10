import { Card, CardHeader, CardBody } from "@heroui/card";

interface CardSkeletonProps {
    showHeader?: boolean;
    showFooter?: boolean;
    contentLines?: number;
    className?: string;
}

export const CardSkeleton = ({
    showHeader = true,
    showFooter = false,
    contentLines = 3,
    className = ""
}: CardSkeletonProps) => {
    return (
        <Card className={`shadow-lg ${className}`}>
            {showHeader && (
                <CardHeader className="pb-4">
                    <div className="space-y-2 w-full">
                        <div className="h-6 w-3/4 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-4 w-1/2 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>
                </CardHeader>
            )}

            <CardBody className="space-y-3">
                {Array.from({ length: contentLines }).map((_, index) => (
                    <div key={index} className="space-y-2">
                        <div
                            className="bg-gray-200 rounded-lg animate-pulse"
                            style={{
                                height: '16px',
                                width: index === contentLines - 1 ? '60%' : '100%'
                            }}
                        ></div>
                    </div>
                ))}
            </CardBody>

            {showFooter && (
                <div className="p-6 pt-0">
                    <div className="flex justify-end space-x-3">
                        <div className="h-8 w-16 bg-gray-200 rounded-lg animate-pulse"></div>
                        <div className="h-8 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>
                </div>
            )}
        </Card>
    );
};
