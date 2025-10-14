"use client";
import { usePostsOptions } from "@/shared/hooks/usePosts";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@/shared/config/navigation";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Post } from "@/shared/lib/db/schema";
import PostsLoading from "./loading";

export default function Page() {
    // Use the cached posts that were prefetched in the layout on the server
    // This allows for instant rendering from cache with no loading state flash
    const { data: posts, isLoading, isError, error } = useQuery(usePostsOptions());

    // Only show loading if we truly have no data (shouldn't happen with prefetch)
    // This prevents the flash of loading state during hydration
    if (isLoading && !posts) {
        return <PostsLoading />;
    }

    if (isError) {
        console.error("Error fetching posts:", error);
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h2 className="text-2xl font-bold text-red-600 mb-4">An Error Occurred</h2>
                <p className="text-gray-700">We were unable to fetch the posts. Please try again later.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Posts</h1>
                <p className="text-gray-600">Discover and read our latest posts</p>
                <p>(The posts are prefetched on the server with TanStack Query)</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts?.map((post: Post) => (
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

            {posts?.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No posts available at the moment.</p>
                </div>
            )}
        </div>
    );
}