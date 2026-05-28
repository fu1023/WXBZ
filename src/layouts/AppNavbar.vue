<template>
  <div class="navbar">
    <div class="navbar-left">
      <el-button
        :icon="appStore.sidebarCollapsed ? Expand : Fold"
        link
        class="collapse-btn"
        @click="appStore.toggleSidebar()"
      />
      <span class="system-title">装备维修保障系统</span>
    </div>
    <div class="navbar-right">
      <el-tag
        type="info"
        size="small"
        effect="plain"
        class="equipment-tag"
      >
        {{ equipmentName }}
      </el-tag>
      <el-button
        :icon="isDark ? Sunny : Moon"
        link
        class="theme-toggle"
        @click="appStore.toggleTheme()"
      />
      <span class="current-time">{{ currentTime }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useAppStore } from '@/stores/appStore'
import { useEquipmentStore } from '@/stores/equipmentStore'
import { Fold, Expand, Moon, Sunny } from '@element-plus/icons-vue'
import dayjs from 'dayjs'

const appStore = useAppStore()
const equipmentStore = useEquipmentStore()
const currentTime = ref(dayjs().format('YYYY-MM-DD HH:mm:ss'))

let timer: number
onMounted(() => {
  timer = window.setInterval(() => {
    currentTime.value = dayjs().format('YYYY-MM-DD HH:mm:ss')
  }, 1000)
})
onUnmounted(() => clearInterval(timer))

const isDark = computed({
  get: () => appStore.theme === 'dark',
  set: () => {},
})

const equipmentName = computed(() => equipmentStore.equipment?.name || 'XX型相控阵雷达')
</script>

<style lang="scss" scoped>
.navbar {
  height: $header-height;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border-bottom: 1px solid var(--glass-border);
  flex-shrink: 0;
  position: relative;
  z-index: 15;
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.system-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.collapse-btn {
  color: var(--text-secondary);
  font-size: 18px;

  &:hover {
    color: var(--text-primary);
  }
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.equipment-tag {
  cursor: default;
  font-family: 'DIN', 'Courier New', monospace;
  font-size: 12px;
}

.theme-toggle {
  color: var(--text-secondary);
  font-size: 18px;

  &:hover {
    color: var(--color-warning);
  }
}

.current-time {
  font-size: 13px;
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
  font-family: 'DIN', 'Courier New', monospace;
}
</style>
