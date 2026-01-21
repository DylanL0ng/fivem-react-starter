import { create } from 'zustand'

interface GlobalState {
    version: string
    visible: boolean
    setVisible: (visible: boolean) => void
    data: any
    setData: (data: any) => void
}

export const useGlobalStore = create<GlobalState>((set) => ({
    version: '1.0.0',
    visible: false,
    setVisible: (visible) => set({ visible }),
    data: null,
    setData: (data) => set({ data }),
}))
