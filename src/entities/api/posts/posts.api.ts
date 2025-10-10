import { Post, InsertPost } from '@/shared/lib/db/schema'
import { SelectPosts, InsertPostData, SelectPost } from './posts.query'


export const postsAPI = {
    async getPosts(id: string): Promise<Post[]> {

        return await SelectPosts(id)
    },
    async getPostById(id: number): Promise<Post> {
        return await SelectPost(id)
    },
    async createPost(postData: InsertPost): Promise<Post> {
        return await InsertPostData(postData)
    }
}