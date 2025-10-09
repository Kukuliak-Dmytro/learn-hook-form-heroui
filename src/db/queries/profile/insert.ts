import { db } from '@/db/index'
import { profilesTable } from '@/db/schema'
import { InsertProfile } from '@/db/schema'

//this is the standard way of inserting, SQL-like syntax
export const insertProfile = async (profile: InsertProfile) => {
    const result = await db.insert(profilesTable).values(profile).returning()
    return result[0]
}
