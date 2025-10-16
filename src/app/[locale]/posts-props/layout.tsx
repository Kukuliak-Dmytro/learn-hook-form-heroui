/**
 * Posts Props Layout - Pure Server Component (No React Query)
 * 
 * ARCHITECTURE:
 * - Simple Server Component layout wrapper
 * - No prefetching, no cache population
 * - Child pages fetch their own data directly from the database
 * - Each navigation triggers a fresh server-side fetch
 * 
 * COMPARISON TO /posts:
 * /posts: Uses TanStack Query with SSR prefetch, client-side cache, refetching capabilities
 * /posts-props: Pure Server Components, direct DB queries, simpler but less interactive
 */
export default function PostsPropsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="container mx-auto px-4 py-4">
                <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4 mb-6" role="alert">
                    <p className="font-bold">Server Components + Props Architecture</p>
                    <p className="text-sm">This page uses direct database fetching with no client-side cache. Compare with /posts (TanStack Query).</p>
                </div>
            </div>
            {children}
        </div>
    );
}


