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
        <div className="w-screen h-screen flex items-center justify-center text-white bg-black/50 font-sans">
            <div className="p-8 bg-neutral-800/80 rounded-[2rem] border border-white/10 shadow-2xl backdrop-blur-xl text-center max-w-md w-full">
                <h1 className="text-4xl font-black tracking-tighter mb-4 uppercase">FiveM React + Tailwind</h1>
                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                    This variant uses Tailwind CSS for styling.
                </p>
                <div className="bg-black/20 p-4 rounded-xl text-left text-xs overflow-auto max-h-48">
                    <pre>
                        {JSON.stringify(data, null, 2)}
                    </pre>
                </div>
            </div>
        </div>
    )
}

export default App
