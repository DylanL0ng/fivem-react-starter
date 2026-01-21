import { useEffect } from 'react'
import { useNuiEvent } from '@/utils/nui'
import { useGlobalStore } from '@/store/useGlobalStore'

export const NuiLogic = () => {
    const setVisible = useGlobalStore((state) => state.setVisible)
    const setData = useGlobalStore((state) => state.setData)

    // Listen for 'setVisible' event from Lua
    useNuiEvent<boolean>('setVisible', (visible) => {
        setVisible(visible)
    })

    // Listen for 'updateData' event from Lua
    useNuiEvent<any>('updateData', (data) => {
        setData(data)
    })

    // Handle ESC key to close NUI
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
    }, [setVisible])

    return null // This is a logic-only component
}
