<template>
  <div class="main-layout" :class="{ collapsed: appStore.sidebarCollapsed }">
    <!-- 3D Radar Model Background -->
    <RadarModel />

    <!-- Sidebar Overlay -->
    <AppSidebar />

    <!-- Main Area -->
    <div class="main-area">
      <AppNavbar />

      <!-- Content Area -->
      <div class="content-area">
        <!-- Default model view (empty, panels provide the UI) -->
        <router-view />

        <!-- Right info panels (always visible) -->
        <InfoPanels />

        <!-- Floating windows for opened pages -->
        <FloatingWindow
          v-for="winRef in normalWindows"
          :key="winRef.state.id"
          :win="winRef.state"
          :comp="winRef.component"
        />

        <!-- Minimized windows bar -->
        <MinimizedBar />

        <!-- Bottom status bar -->
        <StatusBar />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/stores/appStore'
import { useWindowStore } from '@/stores/windowStore'
import RadarModel from '@/components/RadarModel.vue'
import AppSidebar from './AppSidebar.vue'
import AppNavbar from './AppNavbar.vue'
import InfoPanels from '@/components/InfoPanels.vue'
import StatusBar from '@/components/StatusBar.vue'
import FloatingWindow from '@/components/FloatingWindow.vue'
import MinimizedBar from '@/components/MinimizedBar.vue'

const appStore = useAppStore()
const windowStore = useWindowStore()

const normalWindows = computed(() =>
  windowStore.windows.filter((w) => !w.state.minimized)
)
</script>

<style lang="scss" scoped>
.main-layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
  position: relative;
}

.main-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  z-index: 1;
}

.content-area {
  flex: 1;
  overflow: hidden;
  position: relative;
}
</style>
