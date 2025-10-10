import { db } from '@/shared/lib/db/index'
import { profilesTable, InsertProfile } from '@/shared/lib/db/schema'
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

export const insertProfile = async (profileData: InsertProfile) => {
    const result = await db.insert(profilesTable).values(profileData).returning()
    return result[0]
}
