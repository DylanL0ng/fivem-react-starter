import React, { useState, useEffect } from 'react'
import { useNuiEvent, fetchNui } from './utils/nui'
import { Button } from './components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './components/ui/card'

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
        <div className="w-screen h-screen flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <Card className="max-w-md w-full border-white/10 bg-neutral-900/90 text-white shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-3xl font-black tracking-tighter uppercase">FiveM + Shadcn</CardTitle>
                    <CardDescription className="text-neutral-400">
                        Modern UI components for your FiveM resource.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="bg-black/20 p-4 rounded-lg overflow-auto max-h-48">
                        <pre className="text-xs text-neutral-300">
                            {JSON.stringify(data, null, 2) || "Waiting for data..."}
                        </pre>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between gap-4">
                    <Button variant="outline" onClick={() => fetchNui('close')} className="border-white/10 hover:bg-white/5 text-white">
                        Close
                    </Button>
                    <Button onClick={() => fetchNui('someAction')} className="bg-white text-black hover:bg-neutral-200">
                        Confirm
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}

export default App
