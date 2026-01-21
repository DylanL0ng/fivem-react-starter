import React from 'react'
import { NuiLogic } from './store/NuiLogic'
import { useGlobalStore } from './store/useGlobalStore'

function App() {
    const visible = useGlobalStore((state) => state.visible)
    const data = useGlobalStore((state) => state.data)

    if (!visible) return <NuiLogic />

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
            <NuiLogic />
            <div style={{
                padding: '2rem',
                backgroundColor: 'rgba(30, 30, 30, 0.8)',
                borderRadius: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center'
            }}>
                <h1>FiveM React + Zustand</h1>
                <p>This variant uses Zustand for state management.</p>
                <pre style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    textAlign: 'left',
                    maxHeight: '200px',
                    overflow: 'auto'
                }}>
                    {JSON.stringify(data, null, 2)}
                </pre>
            </div>
        </div>
    )
}

export default App
