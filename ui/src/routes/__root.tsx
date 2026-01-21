import { createRootRoute, Outlet } from '@tanstack/react-router'
import { NuiLogic } from '@/store/NuiLogic'
import { useGlobalStore } from '@/store/useGlobalStore'
import { ResponsiveScale } from '@/components/ResponsiveScale'

export const rootRoute = createRootRoute({
    component: RootComponent,
})

function RootComponent() {
    const visible = useGlobalStore((state) => state.visible)

    if (!visible && !window.location.search.includes('debug')) {
        return <NuiLogic />
    }

    return (
        <div className="w-screen h-screen bg-transparent text-white font-sans overflow-hidden">
            <NuiLogic />
            <ResponsiveScale baseWidth={1920} baseHeight={1080}>
                <div className="w-[800px] flex flex-col items-center">
                    <header className="mb-8 flex justify-center items-center">
                        <h1 className="text-4xl font-black tracking-tighter bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent uppercase">
                            FiveM Template
                        </h1>
                    </header>
                    <main className="w-full">
                        <Outlet />
                    </main>
                </div>
            </ResponsiveScale>
        </div>
    )
}
