<template>
  <div
    class="floating-window"
    :class="{ minimized: win.minimized, dragging: isDragging, resizing: isResizing }"
    :style="windowStyle"
    @mousedown="focusWindow"
  >
    <!-- Header (drag handle) -->
    <div
      class="win-header"
      @mousedown="startDrag"
    >
      <span class="win-title">{{ win.title }}</span>
      <div class="win-actions">
        <button class="win-btn minimize" title="最小化" @click.stop="toggleMinimize">—</button>
        <button class="win-btn close" title="关闭" @click.stop="close">✕</button>
      </div>
    </div>

    <!-- Body (hidden when minimized) -->
    <div v-show="!win.minimized" class="win-body">
      <Suspense>
        <component :is="comp" v-bind="win.props ?? {}" />
        <template #fallback>
          <div class="win-loading">加载中...</div>
        </template>
      </Suspense>
    </div>

    <!-- Resize handles (only when not minimized) -->
    <template v-if="!win.minimized">
      <div class="resize-handle n" @mousedown.prevent.stop="startResize($event, 'n')" />
      <div class="resize-handle ne" @mousedown.prevent.stop="startResize($event, 'ne')" />
      <div class="resize-handle e" @mousedown.prevent.stop="startResize($event, 'e')" />
      <div class="resize-handle se" @mousedown.prevent.stop="startResize($event, 'se')" />
      <div class="resize-handle s" @mousedown.prevent.stop="startResize($event, 's')" />
      <div class="resize-handle sw" @mousedown.prevent.stop="startResize($event, 'sw')" />
      <div class="resize-handle w" @mousedown.prevent.stop="startResize($event, 'w')" />
      <div class="resize-handle nw" @mousedown.prevent.stop="startResize($event, 'nw')" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onBeforeUnmount } from 'vue'
import type { WindowState } from '@/stores/windowStore'
import { useWindowStore } from '@/stores/windowStore'

const props = defineProps<{
  win: WindowState
  comp: any
}>()

const store = useWindowStore()

const isDragging = ref(false)
const isResizing = ref(false)

// Drag state
let dragStartX = 0
let dragStartY = 0
let winStartX = 0
let winStartY = 0

// Resize state
let resizeDir = ''
let resizeStartX = 0
let resizeStartY = 0
let resizeStartW = 0
let resizeStartH = 0
let resizeStartWinX = 0
let resizeStartWinY = 0

const MIN_W = 400
const MIN_H = 280

const windowStyle = computed(() => {
  if (props.win.minimized) {
    return {
      zIndex: props.win.zIndex,
    }
  }
  return {
    left: `${props.win.x}px`,
    top: `${props.win.y}px`,
    width: `${props.win.width}px`,
    height: `${props.win.height}px`,
    zIndex: props.win.zIndex,
  }
})

function clampX(x: number, w: number): number {
  return Math.max(0, Math.min(x, window.innerWidth - Math.max(200, w * 0.3)))
}

function clampY(y: number, h: number): number {
  return Math.max(0, Math.min(y, window.innerHeight - 40))
}

function focusWindow() {
  store.focusWindow(props.win.id)
}

function close() {
  store.closeWindow(props.win.id)
}

function toggleMinimize() {
  store.minimizeWindow(props.win.id)
}

// --- Drag ---
let dragMoved = false

function startDrag(e: MouseEvent) {
  // Ignore clicks on buttons
  const target = e.target as HTMLElement
  if (target.closest('button')) return

  isDragging.value = true
  dragMoved = false
  dragStartX = e.clientX
  dragStartY = e.clientY
  winStartX = props.win.x
  winStartY = props.win.y
  document.addEventListener('mousemove', onDragMove)
  document.addEventListener('mouseup', onDragEnd)
}

function onDragMove(e: MouseEvent) {
  const dx = e.clientX - dragStartX
  const dy = e.clientY - dragStartY
  if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
    dragMoved = true
  }
  if (dragMoved) {
    const newX = clampX(winStartX + dx, props.win.width)
    const newY = clampY(winStartY + dy, props.win.height)
    store.updatePosition(props.win.id, newX, newY)
  }
}

function onDragEnd() {
  isDragging.value = false
  document.removeEventListener('mousemove', onDragMove)
  document.removeEventListener('mouseup', onDragEnd)
  // If it was a click (not drag) on minimized window, restore
  if (!dragMoved && props.win.minimized) {
    store.minimizeWindow(props.win.id)
  }
}

function onHeaderClick() {
  // Handled by drag end logic above
}

// --- Resize ---
function startResize(e: MouseEvent, dir: string) {
  isResizing.value = true
  resizeDir = dir
  resizeStartX = e.clientX
  resizeStartY = e.clientY
  resizeStartW = props.win.width
  resizeStartH = props.win.height
  resizeStartWinX = props.win.x
  resizeStartWinY = props.win.y
  document.addEventListener('mousemove', onResizeMove)
  document.addEventListener('mouseup', onResizeEnd)
}

function onResizeMove(e: MouseEvent) {
  const dx = e.clientX - resizeStartX
  const dy = e.clientY - resizeStartY

  let newW = resizeStartW
  let newH = resizeStartH
  let newX = resizeStartWinX
  let newY = resizeStartWinY

  if (resizeDir.includes('e')) {
    newW = Math.max(MIN_W, resizeStartW + dx)
  }
  if (resizeDir.includes('w')) {
    newW = Math.max(MIN_W, resizeStartW - dx)
    newX = resizeStartWinX + (resizeStartW - newW)
  }
  if (resizeDir.includes('s')) {
    newH = Math.max(MIN_H, resizeStartH + dy)
  }
  if (resizeDir.includes('n')) {
    newH = Math.max(MIN_H, resizeStartH - dy)
    newY = resizeStartWinY + (resizeStartH - newH)
  }

  // Clamp
  newX = clampX(newX, newW)
  newY = clampY(newY, newH)

  store.updatePosition(props.win.id, newX, newY)
  store.updateSize(props.win.id, newW, newH)
}

function onResizeEnd() {
  isResizing.value = false
  document.removeEventListener('mousemove', onResizeMove)
  document.removeEventListener('mouseup', onResizeEnd)
}

onBeforeUnmount(() => {
  document.removeEventListener('mousemove', onDragMove)
  document.removeEventListener('mouseup', onDragEnd)
  document.removeEventListener('mousemove', onResizeMove)
  document.removeEventListener('mouseup', onResizeEnd)
})
</script>

<style lang="scss" scoped>
.floating-window {
  position: fixed;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18), 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: box-shadow 0.2s;

  &.dragging,
  &.resizing {
    transition: none;
    user-select: none;
  }

  &.minimized {
    position: relative;
    border-radius: 6px;
    min-width: 160px;
    max-width: 220px;
    height: 36px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
    margin: 0 4px;
    flex-shrink: 0;
  }
}

.win-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  height: 38px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  color: #fff;
  cursor: grab;
  flex-shrink: 0;
  user-select: none;

  .dragging & {
    cursor: grabbing;
  }

  .minimized & {
    height: 36px;
    padding: 0 10px;
    cursor: pointer;
    border-radius: 6px;
  }
}

.win-title {
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.win-actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
  margin-left: 8px;
}

.win-btn {
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #fff;
  background: rgba(255, 255, 255, 0.15);
  transition: background 0.15s;
  line-height: 1;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }

  &.close:hover {
    background: rgba(255, 80, 80, 0.7);
  }
}

.win-body {
  flex: 1;
  overflow: auto;
  position: relative;
}

.win-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #999;
  font-size: 14px;
}

// Resize handles
.resize-handle {
  position: absolute;
  z-index: 10;

  &.n {
    top: 0;
    left: 8px;
    right: 8px;
    height: 6px;
    cursor: n-resize;
  }

  &.ne {
    top: 0;
    right: 0;
    width: 10px;
    height: 10px;
    cursor: ne-resize;
  }

  &.e {
    top: 8px;
    right: 0;
    bottom: 8px;
    width: 6px;
    cursor: e-resize;
  }

  &.se {
    bottom: 0;
    right: 0;
    width: 10px;
    height: 10px;
    cursor: se-resize;
  }

  &.s {
    bottom: 0;
    left: 8px;
    right: 8px;
    height: 6px;
    cursor: s-resize;
  }

  &.sw {
    bottom: 0;
    left: 0;
    width: 10px;
    height: 10px;
    cursor: sw-resize;
  }

  &.w {
    top: 8px;
    left: 0;
    bottom: 8px;
    width: 6px;
    cursor: w-resize;
  }

  &.nw {
    top: 0;
    left: 0;
    width: 10px;
    height: 10px;
    cursor: nw-resize;
  }
}
</style>
