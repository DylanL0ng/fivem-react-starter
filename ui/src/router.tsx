import { createRouter, createMemoryHistory } from '@tanstack/react-router'
import { rootRoute } from './routes/__root'
import { indexRoute } from './routes/index'
import { settingsRoute } from './routes/settings'

// Memory history is best for NUI as it doesn't rely on URL paths
const memoryHistory = createMemoryHistory({
    initialEntries: ['/'],
})

// Setup the route tree
const routeTree = rootRoute.addChildren([indexRoute, settingsRoute])

// Create and export the router
export const router = createRouter({
    routeTree,
    history: memoryHistory
})

// Register the router for type safety
declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}
