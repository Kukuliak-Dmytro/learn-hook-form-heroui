"use client"
import { usePost } from "@/shared/hooks/index";
import { useParams } from "next/navigation";

export default function Page({ }: {
    params: Promise<{ slug: string }>
}) {
    const params = useParams<{ slug: string }>()
    const { data: post, isLoading, error } = usePost(params.slug)
    console.log(post)
    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error.message}</div>
    return <div>My Post: {post?.title}</div>
}