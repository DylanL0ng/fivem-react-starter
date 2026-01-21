import React from 'react'
import { NuiLogic } from './store/NuiLogic'
import { useGlobalStore } from './store/useGlobalStore'
import { Button } from './components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './components/ui/card'
import { fetchNui } from './utils/nui'
import { createRootRoute, createRoute, createRouter, Outlet, Link } from '@tanstack/react-router'

const Root = () => {
    const visible = useGlobalStore((state) => state.visible)
    const setVisible = useGlobalStore((state) => state.setVisible)
    const data = useGlobalStore((state) => state.data)

    if (!visible) return <NuiLogic />

    return (
        <div className="w-screen h-screen flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <NuiLogic />
            <Card className="max-w-md w-full border-white/10 bg-neutral-900/90 text-white shadow-2xl">
                <CardHeader>
                    <nav className="flex gap-4 justify-center mb-4">
                        <Link to="/" className="text-sm font-medium transition-colors hover:text-white/80" activeProps={{ className: 'text-white underline' }}>Home</Link>
                        <Link to="/about" className="text-sm font-medium transition-colors hover:text-white/80" activeProps={{ className: 'text-white underline' }}>About</Link>
                    </nav>
                    <CardTitle className="text-3xl font-black tracking-tighter uppercase">FiveM Full Stack</CardTitle>
                    <CardDescription className="text-neutral-400">
                        Zustand + Router + Shadcn + Tailwind
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Outlet context={{ data }} />
                </CardContent>
                <CardFooter className="flex justify-between gap-4 border-t border-white/5 pt-6">
                    <Button variant="outline" onClick={() => { setVisible(false); fetchNui('close'); }} className="border-white/10 hover:bg-white/5 text-white">
                        Close
                    </Button>
                    <Button onClick={() => fetchNui('someAction')} className="bg-white text-black hover:bg-neutral-200">
                        Action
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}

const rootRoute = createRootRoute({
    component: Root,
})

const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: function Index() {
        const { data } = rootRoute.useContext()
        return (
            <div className="bg-black/20 p-4 rounded-lg overflow-auto max-h-48">
                <p className="text-xs font-mono text-neutral-300">
                    {JSON.stringify(data, null, 2) || "Home Page - No data yet"}
                </p>
            </div>
        )
    },
})

const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/about',
    component: function About() {
        return (
            <div className="bg-black/20 p-4 rounded-lg min-h-[100px] flex items-center justify-center">
                <p className="text-sm text-neutral-400 italic">This is an about page routed via TanStack.</p>
            </div>
        )
    },
})

const routeTree = rootRoute.addChildren([indexRoute, aboutRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}

function App() {
    return null // RouterProvider is in main.tsx
}

export default App
