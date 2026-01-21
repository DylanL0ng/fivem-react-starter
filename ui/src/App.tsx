import React, { useState, useEffect } from 'react'
import { useNuiEvent } from './utils/nui'

function App() {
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
                fetch(`https://${(window as any).GetParentResourceName?.() || 'fivem-resource'}/close`, {
                    method: 'POST',
                    body: JSON.stringify({})
                })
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
            backgroundColor: 'rgba(0,0,0,0.5)',
            fontFamily: 'sans-serif'
        }}>
            <div style={{
                padding: '2rem',
                backgroundColor: '#1f2937',
                borderRadius: '1rem',
                textAlign: 'center'
            }}>
                <h1>FiveM React Base</h1>
                <p>This is the base template with no extra features.</p>
                <pre>{JSON.stringify(data, null, 2)}</pre>
            </div>
        </div>
    )
}

export default App
