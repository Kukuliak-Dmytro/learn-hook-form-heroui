
import { postsAPI } from "@/entities/api/posts";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Link } from "@/shared/config/navigation";
import { notFound } from "next/navigation";

// Force dynamic rendering for this route
//I think this is AI slop
// export const dynamic = 'force-dynamic';

export default async function Page({ params }: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params;
    const post = await postsAPI.getPostById(parseInt(slug));

    if (!post) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="mb-6">
                <Link href="/posts">
                    <Button
                        color="default"
                        variant="bordered"
                        size="sm"
                        className="mb-4"
                    >
                        ← Back to Posts
                    </Button>
                </Link>
            </div>

            <Card className="shadow-lg">
                <CardHeader className="pb-4">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <Chip
                            size="sm"
                            variant="flat"
                            color="primary"
                        >
                            Post #{post.id}
                        </Chip>
                        <Chip
                            size="sm"
                            variant="flat"
                            color="default"
                        >
                            {new Date(post.createdAt).toLocaleDateString()}
                        </Chip>
                        {post.updatedAt && post.updatedAt !== post.createdAt && (
                            <Chip
                                size="sm"
                                variant="flat"
                                color="secondary"
                            >
                                Updated {new Date(post.updatedAt).toLocaleDateString()}
                            </Chip>
                        )}
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900">
                        {post.title}
                    </h1>
                </CardHeader>

                <CardBody className="pt-0">
                    <div className="prose prose-lg max-w-none">
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {post.content}
                        </p>
                    </div>
                </CardBody>

                <CardFooter className="pt-6 border-t border-gray-200">
                    <div className="flex justify-between items-center w-full">
                        <div className="text-sm text-gray-500">
                            Created: {new Date(post.createdAt).toLocaleString()}
                        </div>
                        <Link href="/posts">
                            <Button
                                color="primary"
                                variant="flat"
                            >
                                View All Posts
                            </Button>
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}