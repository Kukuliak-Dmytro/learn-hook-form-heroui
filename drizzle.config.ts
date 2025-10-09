import { config } from 'dotenv';
import { defineConfig } from 'drizzle-kit';

config({ path: '.env.local' });

export default defineConfig({
    schema: './src/db/schema.ts',
    out: './supabase/migrations',
    dialect: 'postgresql',
    //this tells drizzle to only use the public schema
    //this is needed to leave the managed auth.users table alone, as it is managed by supabase
    schemaFilter: ['public'],
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
});
