import { createRoute, Link } from '@tanstack/react-router'
import { rootRoute } from './__root'

export const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => (
        <div className="space-y-6">
            <div className="bg-neutral-800/80 p-8 rounded-[2rem] border border-white/10 shadow-2xl backdrop-blur-xl">
                <h3 className="text-2xl font-black text-white mb-4 tracking-tight">Main Dashboard</h3>
                <p className="text-neutral-400 text-sm leading-relaxed mb-8">
                    This starter template is fully responsive and supports multi-page navigation using TanStack Router.
                </p>

                <div className="flex gap-4">
                    <Link
                        to="/settings"
                        className="flex-1 inline-flex items-center justify-center rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95 bg-white text-black h-12 px-6 shadow-lg shadow-white/5"
                    >
                        Go to Settings
                    </Link>
                </div>
            </div>
        </div>
    ),
})
