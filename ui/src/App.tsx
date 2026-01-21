import React, { useState, useEffect } from 'react'
import { useNuiEvent, fetchNui } from './utils/nui'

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
                textAlign: 'center'
            }}>
                <h1>FiveM React Starter - Base</h1>
                <p>Welcome to your FiveM React NUI.</p>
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
