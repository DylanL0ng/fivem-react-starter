import { createRootRoute, createRoute, createRouter, Outlet, Link } from '@tanstack/react-router'
import React, { useState, useEffect } from 'react'
import { useNuiEvent, fetchNui } from './utils/nui'

const Root = () => {
    const [visible, setVisible] = useState(false)
    const [data, setData] = useState<any>(null)

    useNuiEvent<boolean>('setVisible', (isVisible) => {
        setVisible(isVisible)
    })

    useNuiEvent<any>('updateData', (updatedData) => {
        setData(updatedData)
    })

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setVisible(false)
                fetchNui('close')
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    if (!visible) return null

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }}>
            <div style={{
                padding: '2rem',
                backgroundColor: 'rgba(30, 30, 30, 0.8)',
                borderRadius: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center',
                minWidth: '300px'
            }}>
                <nav style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/" style={{ color: 'white', textDecoration: 'none' }} activeProps={{ style: { fontWeight: 'bold', textDecoration: 'underline' } }}>Home</Link>
                    <Link to="/about" style={{ color: 'white', textDecoration: 'none' }} activeProps={{ style: { fontWeight: 'bold', textDecoration: 'underline' } }}>About</Link>
                </nav>
                <hr style={{ borderColor: 'rgba(255, 255, 255, 0.1)', marginBottom: '1rem' }} />
                <Outlet context={{ data }} />
            </div>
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
            <div>
                <h1>Home Page</h1>
                <p>Welcome to the Router Branch!</p>
                <pre style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    textAlign: 'left',
                    maxHeight: '150px',
                    overflow: 'auto'
                }}>
                    {JSON.stringify(data, null, 2)}
                </pre>
            </div>
        )
    },
})

const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/about',
    component: function About() {
        return (
            <div>
                <h1>About Page</h1>
                <p>This demonstrates type-safe routing.</p>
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
