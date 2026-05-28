import { defineStore } from 'pinia'
import { ref, shallowRef } from 'vue'
import { nanoid } from 'nanoid'
import { getComponent } from '@/utils/componentRegistry'

export interface WindowState {
  id: string
  name: string
  title: string
  x: number
  y: number
  width: number
  height: number
  minimized: boolean
  zIndex: number
  props?: Record<string, any>
}

interface WindowRef {
  state: WindowState
  component: any
}

export const useWindowStore = defineStore('window', () => {
  const windows = ref<WindowRef[]>([])
  const nextZIndex = ref(100)

  function openWindow(name: string, title: string, props?: Record<string, any>) {
    // Check if already open — focus existing
    const existing = windows.value.find((w) => w.state.name === name)
    if (existing) {
      if (existing.state.minimized) {
        existing.state.minimized = false
      }
      focusWindow(existing.state.id)
      return existing.state.id
    }

    const comp = getComponent(name)
    if (!comp) {
      console.warn(`Unknown window component: ${name}`)
      return ''
    }

    const viewportW = window.innerWidth
    const viewportH = window.innerHeight
    const w = Math.min(1000, viewportW - 80)
    const h = Math.min(650, viewportH - 120)
    const x = Math.max(40, (viewportW - w) / 2 + (windows.value.length * 30) % (viewportW / 2))
    const y = Math.max(60, 60 + (windows.value.length * 30) % 200)

    const state: WindowState = {
      id: nanoid(8),
      name,
      title,
      x,
      y,
      width: w,
      height: h,
      minimized: false,
      zIndex: nextZIndex.value++,
      props,
    }

    windows.value.push({ state, component: shallowRef(comp) })
    return state.id
  }

  function closeWindow(id: string) {
    const idx = windows.value.findIndex((w) => w.state.id === id)
    if (idx !== -1) {
      windows.value.splice(idx, 1)
    }
  }

  function minimizeWindow(id: string) {
    const win = windows.value.find((w) => w.state.id === id)
    if (win) {
      win.state.minimized = !win.state.minimized
      if (!win.state.minimized) {
        focusWindow(id)
      }
    }
  }

  function focusWindow(id: string) {
    const win = windows.value.find((w) => w.state.id === id)
    if (win) {
      win.state.zIndex = nextZIndex.value++
    }
  }

  function updatePosition(id: string, x: number, y: number) {
    const win = windows.value.find((w) => w.state.id === id)
    if (win) {
      win.state.x = x
      win.state.y = y
    }
  }

  function updateSize(id: string, width: number, height: number) {
    const win = windows.value.find((w) => w.state.id === id)
    if (win) {
      win.state.width = Math.max(380, width)
      win.state.height = Math.max(280, height)
    }
  }

  return {
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    focusWindow,
    updatePosition,
    updateSize,
  }
})
