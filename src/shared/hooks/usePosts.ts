import { useQuery } from '@tanstack/react-query';
import { httpClient } from '../lib/http';
import { Post } from '@/shared/lib/db/schema';

export function usePosts() {
    return useQuery({
        queryKey: ['posts'],
        queryFn: async () => {
            try {


                const response = await httpClient.get('posts')
                const posts: Post[] = await response.json()
                return posts
            }
            catch (error) {
                console.error('Error fetching posts:', error)
                return []
            }
        }
    });
}
