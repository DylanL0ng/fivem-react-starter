import { createRoute, Link } from '@tanstack/react-router'
import { rootRoute } from './__root'

export const settingsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/settings',
    component: () => (
        <div className="space-y-4">
            <div className="bg-neutral-800/50 p-6 rounded-2xl border border-white/5 backdrop-blur-md shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-4">Settings</h3>
                <p className="text-neutral-400 mb-6">Test the navigation back to home.</p>
                <Link
                    to="/"
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-600/90 h-10 px-4 py-2"
                >
                    Back to Home
                </Link>
            </div>
        </div>
    ),
})
