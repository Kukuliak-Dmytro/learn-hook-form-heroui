import { integer, pgTable, serial, text, timestamp, uuid, pgSchema } from 'drizzle-orm/pg-core';

// Reference Supabase's existing auth schema
const authSchema = pgSchema('auth');

// Reference the existing auth.users table (don't define it, just reference it)
const users = authSchema.table('users', {
    id: uuid('id').primaryKey(),
});

// Your business logic tables in the public schema
export const profilesTable = pgTable('profiles', {
    id: uuid('id').primaryKey().references(() => users.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    age: integer('age').notNull(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at')
        .notNull()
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

export type InsertProfile = typeof profilesTable.$inferInsert;
export type SelectProfile = typeof profilesTable.$inferSelect;

export type InsertPost = typeof postsTable.$inferInsert;
export type SelectPost = typeof postsTable.$inferSelect;
