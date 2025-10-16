import { createClient } from "@/shared/lib/supabase/server";
import { postsAPI } from "@/entities/api/posts/index";
import { Card, CardHeader, CardBody } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Button } from "@heroui/button";
import { Link } from "@/shared/config/navigation";
import { notFound } from "next/navigation";

/**
 * Individual Post Page - Pure Server Component
 * 
 * ARCHITECTURE:
 * - Fetches single post directly from database on each request
 * - Type-safe params from Next.js routing
 * - No client-side data fetching
 * 
 * COMPARISON:
 * This is simpler than the React Query version but:
 * - Cannot refetch without page reload
 * - No optimistic updates if user edits
 * - New server round-trip on every navigation
 */
export default async function PostPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <p className="text-gray-500">Please log in to view this post.</p>
            </div>
        );
    }

    // Direct database query for single post
    const post = await postsAPI.getPostById(Number(id));

    if (!post) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6">
                <Link href="/posts-props">
                    <Button variant="light" color="primary">
                        ← Back to Posts
                    </Button>
                </Link>
            </div>

            <Card className="shadow-xl">
                <CardHeader className="pb-3">
                    <div className="w-full">
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            {post.title}
                        </h1>
                        <div className="flex flex-wrap gap-2">
                            <Chip size="sm" variant="flat" color="primary">
                                Post #{post.id}
                            </Chip>
                            <Chip size="sm" variant="flat" color="default">
                                {new Date(post.createdAt).toLocaleDateString()}
                            </Chip>
                        </div>
                    </div>
                </CardHeader>

                <CardBody className="pt-6">
                    <div className="prose prose-lg max-w-none">
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {post.content}
                        </p>
                    </div>
                </CardBody>
            </Card>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-700">
                    <strong>Note:</strong> This page uses Server Component architecture. 
                    The post data is fetched directly from the database on each request. 
                    Compare with <Link href={`/posts/${id}`} className="underline">/posts/{id}</Link> (React Query version).
                </p>
            </div>
        </div>
    );
}


