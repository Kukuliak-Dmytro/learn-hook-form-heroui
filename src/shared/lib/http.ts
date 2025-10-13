import ky, { type KyInstance } from 'ky';
import { createClient } from '@/shared/lib/supabase/client';

/**
 * Simplified HTTP client with minimal token management
 * 
 * PHILOSOPHY:
 * - Trust Supabase's proactive refresh for most cases
 * - Only handle the edge case of 401 errors with retry
 * - Keep it simple and focused
 * - Use this only on the client, since we import client version of supabase
 * - for the server, we can use the lib  directly, or the ORM functions directly
 */
export const createAuthenticatedClient = (): KyInstance => {
    const supabase = createClient();
    const prefixUrl = typeof window === 'undefined'
        ? `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api`
        : '/api';


    return ky.create({
        prefixUrl,
        timeout: 30000,
        retry: {
            limit: 2, // Reduced retry limit
            methods: ['get', 'put', 'head', 'delete', 'options', 'trace'],
            statusCodes: [408, 413, 429, 500, 502, 503, 504],
        },
        hooks: {
            beforeRequest: [
                async (request) => {
                    // Simple token attachment - let Supabase handle refresh timing
                    const { data: { session } } = await supabase.auth.getSession();
                    if (session?.access_token) {
                        request.headers.set('Authorization', `Bearer ${session.access_token}`);
                    }
                }
            ],
            afterResponse: [
                async (request, options, response) => {
                    // Only handle 401 errors - the edge case you're concerned about
                    if (response.status === 401) {
                        console.log('Received 401, attempting token refresh...');

                        try {
                            const { data: refreshData, error: refreshError } = await supabase.auth.refreshSession();

                            if (refreshError || !refreshData.session?.access_token) {
                                throw new Error('Authentication failed');
                            }

                            // Retry the request with the new token
                            const retryResponse = await fetch(request.url, {
                                method: request.method,
                                headers: {
                                    ...Object.fromEntries(request.headers.entries()),
                                    'Authorization': `Bearer ${refreshData.session.access_token}`
                                },
                                body: request.body,
                            });

                            if (retryResponse.ok) {
                                return new Response(retryResponse.body, {
                                    status: retryResponse.status,
                                    statusText: retryResponse.statusText,
                                    headers: retryResponse.headers,
                                });
                            } else {
                                throw new Error('Authentication failed after retry');
                            }
                        } catch {
                            throw new Error('Authentication failed');
                        }
                    }

                    return response;
                }
            ],
            beforeError: [
                (error) => {
                    // Just let ky handle the error - it's already well-structured
                    return error;
                }
            ]
        }
    });
};

// Export the configured client
export const httpClient = createAuthenticatedClient();

// Export individual methods for convenience
export const { get, post, put, delete: del, patch } = httpClient;
