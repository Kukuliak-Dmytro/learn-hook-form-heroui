import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from '@/shared/config/routing';

export async function updateSession(
    request: NextRequest,
    response: NextResponse
) {
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) =>
                        request.cookies.set(name, value)
                    );
                    cookiesToSet.forEach(({ name, value, options }) =>
                        response.cookies.set(name, value, options)
                    );
                }
            }
        }
    );

    const {
        data: { user }
    } = await supabase.auth.getUser();



    // Handle authentication redirects while preserving locale
    if (
        !user &&
        !request.nextUrl.pathname.includes('/auth/') &&
        !request.nextUrl.pathname.startsWith('/error') &&
        !request.nextUrl.pathname.startsWith('/_next') &&
        !request.nextUrl.pathname.startsWith('/api')
    ) {
        // Extract locale from current path
        const pathSegments = request.nextUrl.pathname.split('/');
        const locale = pathSegments[1];

        // Check if the first segment is a valid locale
        const isValidLocale = routing.locales.includes(locale as typeof routing.locales[number]);

        // Create redirect URL with proper locale
        const redirectUrl = request.nextUrl.clone();
        if (isValidLocale) {
            redirectUrl.pathname = `/${locale}/auth/login`;
        } else {
            // If no locale in path, redirect to default locale login
            redirectUrl.pathname = `/auth/login`;
        }

        return NextResponse.redirect(redirectUrl);
    }

    return response;
}