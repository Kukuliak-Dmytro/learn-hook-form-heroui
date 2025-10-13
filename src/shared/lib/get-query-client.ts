import { QueryClient, isServer } from '@tanstack/react-query'

//This is a utility for creating a query client
//if it's called on the server, it will create a new query client each time
//if it's called on the client, it will return the same query client if it already exists
//this is very important, so we don't re-make a new client if React suspends during the initial render
//this may not be needed if we have a suspense boundary BELOW the creation of the query client
//but for the sake of simplicity, we'll keep it here
/**
 * Creates a new query client
 * @returns {QueryClient} A new query client
 */
function makeQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                // With SSR, we usually want to set some default staleTime
                // above 0 to avoid refetching immediately on the client
                staleTime: 60 * 1000,
            },
        },
    })
}

let browserQueryClient: QueryClient | undefined = undefined

export function getQueryClient() {
    if (isServer) {
        // Server: always make a new query client
        return makeQueryClient()
    } else {
        // Browser: make a new query client if we don't already have one
        // This is very important, so we don't re-make a new client if React
        // suspends during the initial render. This may not be needed if we
        // have a suspense boundary BELOW the creation of the query client
        if (!browserQueryClient) browserQueryClient = makeQueryClient()
        return browserQueryClient
    }
}

