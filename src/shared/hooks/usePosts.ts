import { queryOptions } from '@tanstack/react-query';
import { Post } from '@/shared/lib/db/schema';
import { httpClient } from '../lib/http';

/**
 * Client-side query options for fetching posts via API
 * 
 * NOTE: Server-side prefetching uses postsAPI.getPosts() directly - no HTTP overhead
 * Client-side uses this hook which calls /api/posts with httpClient's retry/refresh logic
 */
export function usePostsOptions() {
    return queryOptions({
        queryKey: ['posts'],
        queryFn: async () => {
            const response = await httpClient.get('posts');
            const posts: Post[] = await response.json();
            return posts;
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
    });
}
