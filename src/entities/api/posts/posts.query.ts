import { db } from '@/shared/lib/db/index'
import { postsTable, InsertPost } from '@/shared/lib/db/schema'
import { eq } from 'drizzle-orm'

export const SelectPosts = async (id: string) => {
    const result = await db.select().from(postsTable).where(eq(postsTable.profileId, id))
    return result
}
export const SelectPost = async (id: number) => {
    const result = await db.select().from(postsTable).where(eq(postsTable.id, id))
    return result[0]
}

export const InsertPostData = async (postData: InsertPost) => {
    const result = await db.insert(postsTable).values(postData).returning()
    return result[0]
}