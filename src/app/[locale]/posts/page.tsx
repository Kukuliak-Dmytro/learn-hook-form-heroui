"use client";

import { usePosts } from "@/shared/hooks/index";
import { Link } from "@/shared/config/navigation";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Post } from "@/shared/lib/db/schema";

export default function Page() {
    const { data: posts, error } = usePosts();

    if (error) {
        throw error; // Let error boundary handle this
    }

    if (!posts || !Array.isArray(posts)) {
        return null; // Let loading.tsx handle this
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Posts</h1>
                <p className="text-gray-600">Discover and read our latest posts</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post: Post) => (
                    <Card key={post.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <CardHeader className="pb-3">
                            <h3 className="text-xl font-semibold text-gray-900 line-clamp-2">
                                {post.title}
                            </h3>
                        </CardHeader>

                        <CardBody className="pt-0">
                            <p className="text-gray-600 line-clamp-3 mb-4">
                                {post.content}
                            </p>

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
                            </div>
                        </CardBody>

                        <CardFooter className="pt-0">
                            <Link href={`posts/${post.id}`} className="w-full">
                                <Button
                                    color="primary"
                                    variant="flat"
                                    className="w-full"
                                >
                                    Read More
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            {posts.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No posts available at the moment.</p>
                </div>
            )}
        </div>
    );
}