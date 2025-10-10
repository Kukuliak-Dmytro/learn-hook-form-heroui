"use client"
import { usePosts } from "@/shared/hooks/index";

export default function Page() {
    const { data: posts, isLoading, error } = usePosts()
    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error.message}</div>
    return <div>
        {posts?.map(post => <div key={post.id}>{post.title}</div>)}
    </div>
}