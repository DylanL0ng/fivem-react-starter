import { createRoute, Link } from '@tanstack/react-router'
import { rootRoute } from './__root'
import { Button } from "@/components/ui/button"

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
                    <Button asChild className="flex-1 rounded-xl font-bold h-12 shadow-lg shadow-white/5 cursor-pointer">
                        <Link to="/settings">
                            Go to Settings
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    ),
})
