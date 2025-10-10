import { db } from '@/shared/lib/db/index'
import { profilesTable } from '@/shared/lib/db/schema'
import { InsertProfile } from '@/shared/lib/db/schema'

//this is the standard way of inserting, SQL-like syntax
export const insertProfile = async (profile: InsertProfile) => {
    const result = await db.insert(profilesTable).values(profile).returning()
    return result[0]
}
