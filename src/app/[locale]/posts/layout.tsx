import { getQueryClient } from "@/shared/lib/get-query-client";
import { createClient } from "@/shared/lib/supabase/server";
import { postsAPI } from "@/entities/api/posts/index";

/**
 * Posts Layout - Server Component with TanStack Query Prefetching
 * 
 * ARCHITECTURE:
 * - This Server Component prefetches posts data directly from the database using Drizzle ORM
 * - Data is populated into TanStack Query cache before page renders
 * - Client components (page.tsx) hydrate and read from this pre-populated cache
 * - No HTTP request to localhost - direct database access for optimal performance
 * 
 * DATA FLOW:
 * Server: PostsLayout → postsAPI.getPosts() → Database (via Drizzle)
 * Client: useQuery(usePostsOptions()) → Reads from pre-populated cache → Falls back to /api/posts if needed
 */
export default async function PostsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // TanStack Query Server-Side Prefetch: Direct database query, bypasses HTTP layer
    if (user) {
        await getQueryClient().prefetchQuery({
            queryKey: ['posts'],
            queryFn: () => postsAPI.getPosts(user.id)
        });
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {children}
        </div>
    );
}
