import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/shared/lib/supabase/middleware'
import createIntlMiddleware from 'next-intl/middleware'
import { routing } from './shared/config/routing'
import * as Sentry from '@sentry/nextjs'

const intlMiddleware = createIntlMiddleware(routing)

export async function middleware(request: NextRequest) {
    try {
        // Skip middleware for API routes
        if (request.nextUrl.pathname.startsWith('/api/')) {
            console.log('⚡ Middleware: Skipping middleware for API route');
            return NextResponse.next();
        }

        // First, handle internationalization
        const intlResponse = intlMiddleware(request)

        // If intl middleware wants to redirect, respect it
        if (intlResponse.status === 307 || intlResponse.status === 308) {
            return intlResponse
        }

        // Then, handle Supabase authentication
        const authResponse = await updateSession(request, intlResponse)

        // If auth middleware wants to redirect, respect it
        if (authResponse.status === 307 || authResponse.status === 308) {
            return authResponse
        }

        return authResponse
    } catch (error) {
        // Track middleware errors
        Sentry.captureException(error, {
            tags: {
                operation: 'middleware',
                path: request.nextUrl.pathname,
            },
            extra: {
                url: request.url,
                method: request.method,
                userAgent: request.headers.get('user-agent'),
            },
        })

        // Re-throw to let Next.js handle the error
        throw error
    }
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * Feel free to modify this pattern to include more paths.
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}