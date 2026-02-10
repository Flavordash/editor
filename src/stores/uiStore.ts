import { create } from 'zustand'
import type { DeviceSize } from '@restaurant-menu/shared'

interface UIState {
  sidebarTab: 'data' | 'style'
  propertiesPanelOpen: boolean
  devicePreview: DeviceSize
  showPreviewOnly: boolean

  setSidebarTab: (tab: 'data' | 'style') => void
  setPropertiesPanelOpen: (open: boolean) => void
  setDevicePreview: (device: DeviceSize) => void
  togglePreviewOnly: () => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarTab: 'data',
  propertiesPanelOpen: true,
  devicePreview: 'phone',
  showPreviewOnly: false,

  setSidebarTab: (tab) => set({ sidebarTab: tab }),
  setPropertiesPanelOpen: (open) => set({ propertiesPanelOpen: open }),
  setDevicePreview: (device) => set({ devicePreview: device }),
  togglePreviewOnly: () => set((s) => ({ showPreviewOnly: !s.showPreviewOnly })),
}))
