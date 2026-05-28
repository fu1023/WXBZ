<template>
  <div v-if="minimizedWindows.length > 0" class="minimized-bar">
    <div class="minimized-label">已最小化</div>
    <div class="minimized-list">
      <FloatingWindow
        v-for="winRef in minimizedWindows"
        :key="winRef.state.id"
        :win="winRef.state"
        :comp="winRef.component"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useWindowStore } from '@/stores/windowStore'
import FloatingWindow from './FloatingWindow.vue'

const store = useWindowStore()

const minimizedWindows = computed(() =>
  store.windows.filter((w) => w.state.minimized)
)
</script>

<style lang="scss" scoped>
.minimized-bar {
  position: fixed;
  bottom: 40px;
  left: 0;
  right: 0;
  height: 44px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  background: var(--glass-bg-strong);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-top: 1px solid var(--glass-border);
  z-index: 25;
}

.minimized-label {
  font-size: 11px;
  color: var(--text-secondary);
  flex-shrink: 0;
  margin-right: 4px;
}

.minimized-list {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
  overflow-x: auto;
}
</style>
