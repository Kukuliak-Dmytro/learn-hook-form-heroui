import { postsAPI } from "@/entities/api/posts/index";
import { createClient } from "@/shared/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {

    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const posts = await postsAPI.getPosts(user.id);

    return NextResponse.json(posts);
}


export async function POST(request: NextRequest) {
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const postData = await request.json();

    const post = await postsAPI.createPost(postData);
    if (!post) {
        return NextResponse.json({ error: 'Post not created' }, { status: 400 });
    }

    return NextResponse.json(post);
}