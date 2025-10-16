import { createClient } from "@/shared/lib/supabase/server";
import { postsAPI } from "@/entities/api/posts/index";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Link } from "@/shared/config/navigation";
import { Post } from "@/shared/lib/db/schema";

/**
 * Posts Props Page - Pure Server Component
 * 
 * ARCHITECTURE:
 * - Server Component that fetches data directly on each request
 * - No client-side JavaScript for data fetching
 * - No caching (beyond Next.js automatic request deduplication)
 * - Fresh data on every navigation
 * 
 * PROS:
 * - Simple, straightforward code
 * - No client bundle size for data fetching libraries
 * - Always shows fresh data from database
 * - Type-safe props from server to client
 * 
 * CONS:
 * - No client-side refetching without full page refresh
 * - No optimistic updates
 * - No background refetching
 * - Each navigation = new database query
 */
export default async function PostsPropsPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    // Direct database fetch - no HTTP, no cache, no React Query
    const posts: Post[] = user ? await postsAPI.getPosts(user.id) : [];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Posts (Props Architecture)</h1>
                <p className="text-gray-600">Server-rendered posts with direct database queries</p>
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
                            <Link href={`/posts-props/${post.id}`} className="w-full">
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
                    <p className="text-gray-400 text-sm mt-2">
                        {user ? "Create your first post to see it here." : "Please log in to view posts."}
                    </p>
                </div>
            )}
        </div>
    );
}


