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
            backgroundColor: 'rgba(0,0,0,0.5)',
            fontFamily: 'sans-serif'
        }}>
            <NuiLogic />
            <div style={{
                padding: '2rem',
                backgroundColor: '#1f2937',
                borderRadius: '1rem',
                textAlign: 'center'
            }}>
                <h1>FiveM React + Zustand</h1>
                <p>This variant uses Zustand for state management.</p>
                <pre>{JSON.stringify(data, null, 2)}</pre>
            </div>
        </div>
    )
}

export default App
