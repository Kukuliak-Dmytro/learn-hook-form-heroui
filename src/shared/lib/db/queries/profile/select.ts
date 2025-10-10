import { db } from '@/shared/lib/db/index'
import { profilesTable } from '@/shared/lib/db/schema'
import { eq } from 'drizzle-orm'


export const selectProfile = async (id: string) => {
    const result = await db.select().from(profilesTable).where(eq(profilesTable.id, id))
    return result[0]
}
export const selectProfileWithQuery = async (id: string) => {
    const result = await db.query.profilesTable.findFirst({
        where: (profiles, { eq }) => eq(profiles.id, id)
    })
    return result
}
