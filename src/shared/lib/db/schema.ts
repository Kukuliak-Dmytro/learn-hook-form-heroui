import { pgTable, serial, text, timestamp, uuid, pgSchema } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';

// Reference Supabase's existing auth schema
const authSchema = pgSchema('auth');

// Reference the existing auth.users table (don't define it, just reference it)
const users = authSchema.table('users', {
    id: uuid('id').primaryKey(),
});

// Your business logic tables in the public schema
export const profilesTable = pgTable('profiles', {
    id: uuid('id').primaryKey().references(() => users.id, { onDelete: 'cascade' }),
    firstName: text('first_name').notNull(),
    lastName: text('last_name'),
    email: text('email').notNull(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at')
        .$onUpdate(() => new Date()),
});

export const postsTable = pgTable('posts_table', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    content: text('content').notNull(),
    profileId: uuid('profile_id')
        .notNull()
        .references(() => profilesTable.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at')
        .notNull()
        .$onUpdate(() => new Date()),
});

// One type per table - that's it!
export type Profile = typeof profilesTable.$inferSelect;
export type InsertProfile = typeof profilesTable.$inferInsert;
export type Post = typeof postsTable.$inferSelect;
export type InsertPost = typeof postsTable.$inferInsert;
// Zod schema for form validation
export const profileFormSchema = createInsertSchema(profilesTable).omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
