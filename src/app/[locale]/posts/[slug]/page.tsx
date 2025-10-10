import { postsAPI } from "@/entities/api/posts";

export default async function Page({ params }: {

    params: Promise<{ slug: string }>
}) {
    const { slug } = await params;
    const post = await postsAPI.getPostById(parseInt(slug))


    return <div>My Post: {JSON.stringify(post)}</div>
}