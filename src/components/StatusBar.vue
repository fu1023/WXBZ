<template>
  <div class="status-bar">
    <div class="status-item" @click="windowStore.openWindow('EquipmentHealth', '健康状态')">
      <span class="status-indicator" :class="equipmentStatus" />
      <span class="status-text">装备: {{ equipmentStatusText }}</span>
    </div>
    <div class="status-divider" />
    <div class="status-item" @click="windowStore.openWindow('TaskBoard', '任务看板')">
      <span class="status-num">{{ schedulingStore.inProgressTasks.length }}</span>
      <span class="status-text">任务进行中</span>
    </div>
    <div class="status-divider" />
    <div class="status-item" @click="windowStore.openWindow('ApprovalWorkflow', '审批流程')">
      <span class="status-num warn">{{ planStore.pendingApprovalCount }}</span>
      <span class="status-text">待审批方案</span>
    </div>
    <div class="status-divider" />
    <div class="status-item" @click="windowStore.openWindow('SpareParts', '备件管理')">
      <span class="status-num danger">{{ resourceStore.lowStockParts.length }}</span>
      <span class="status-text">低库存备件</span>
    </div>
    <div class="status-divider" />
    <div class="status-item">
      <span class="status-num">{{ trainingStore.publishedCourses.length }}</span>
      <span class="status-text">培训课程</span>
    </div>
    <div class="status-spacer" />
    <div class="status-clock">{{ currentTime }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useEquipmentStore } from '@/stores/equipmentStore'
import { useSchedulingStore } from '@/stores/schedulingStore'
import { usePlanStore } from '@/stores/planStore'
import { useResourceStore } from '@/stores/resourceStore'
import { useTrainingStore } from '@/stores/trainingStore'
import { useWindowStore } from '@/stores/windowStore'
import { EquipmentStatusMap } from '@/types'

const equipmentStore = useEquipmentStore()
const schedulingStore = useSchedulingStore()
const planStore = usePlanStore()
const resourceStore = useResourceStore()
const trainingStore = useTrainingStore()
const windowStore = useWindowStore()

const currentTime = ref('')

let timer: ReturnType<typeof setInterval> | null = null

function updateTime() {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('zh-CN', { hour12: false })
}

onMounted(async () => {
  updateTime()
  timer = setInterval(updateTime, 1000)
  await Promise.all([
    equipmentStore.fetchEquipment(),
    schedulingStore.fetchTasks(),
    planStore.fetchPlans(),
    resourceStore.fetchSpareParts(),
    trainingStore.fetchCourses(),
  ])
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const equipmentStatusText = computed(() => {
  const s = equipmentStore.equipment?.status
  return s ? EquipmentStatusMap[s] ?? s : '未知'
})

const equipmentStatus = computed(() => {
  const s = equipmentStore.equipment?.status
  if (s === 'normal') return 'normal'
  if (s === 'warning' || s === 'maintenance') return 'degraded'
  if (s === 'fault') return 'fault'
  return ''
})
</script>

<style lang="scss" scoped>
.status-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40px;
  display: flex;
  align-items: center;
  gap: 0;
  padding: 0 20px;
  background: var(--glass-bg-strong);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border-top: 1px solid var(--glass-border);
  z-index: 20;
  font-size: 12px;
  color: var(--text-secondary);
}

.status-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 16px;
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: var(--text-primary);
  }
}

.status-indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;

  &.normal { background: #2E7D32; box-shadow: 0 0 6px rgba(46, 125, 50, 0.6); }
  &.degraded { background: #E67E22; box-shadow: 0 0 6px rgba(230, 126, 34, 0.6); }
  &.fault { background: #C0392B; box-shadow: 0 0 6px rgba(192, 57, 43, 0.6); }
}

.status-text { white-space: nowrap; }

.status-num {
  font-weight: 700;
  font-family: 'DIN', 'Courier New', monospace;
  font-size: 14px;
  color: var(--text-primary);

  &.warn { color: var(--color-warning); }
  &.danger { color: var(--color-danger); }
}

.status-divider {
  width: 1px;
  height: 18px;
  background: var(--glass-border);
}

.status-spacer { flex: 1; }

.status-clock {
  font-family: 'DIN', 'Courier New', monospace;
  font-size: 13px;
  color: var(--text-primary);
  padding-right: 8px;
}
</style>
