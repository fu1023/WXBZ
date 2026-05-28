<template>
  <div class="info-panels">
    <!-- Health Score Panel -->
    <div class="info-card health-card" @click="windowStore.openWindow('EquipmentHealth', '健康状态')">
      <div class="card-icon">
        <el-icon :size="22"><Monitor /></el-icon>
      </div>
      <div class="card-body">
        <div class="card-label">装备健康评分</div>
        <div class="health-value" :class="healthColor">
          {{ equipmentStore.equipment?.healthScore ?? '--' }}
        </div>
      </div>
    </div>

    <!-- Task Status Panel -->
    <div class="info-card task-card" @click="windowStore.openWindow('TaskBoard', '任务看板')">
      <div class="card-icon">
        <el-icon :size="22"><Calendar /></el-icon>
      </div>
      <div class="card-body">
        <div class="card-label">任务状态</div>
        <div class="task-bars">
          <div class="task-bar-row">
            <span class="task-dot todo" />
            <span>待办</span>
            <span class="task-num">{{ schedulingStore.todoTasks.length }}</span>
          </div>
          <div class="task-bar-row">
            <span class="task-dot progress" />
            <span>进行中</span>
            <span class="task-num">{{ schedulingStore.inProgressTasks.length }}</span>
          </div>
          <div class="task-bar-row">
            <span class="task-dot done" />
            <span>已完成</span>
            <span class="task-num">{{ schedulingStore.completedTasks.length }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Alerts Panel -->
    <div class="info-card alerts-card">
      <div class="card-icon">
        <el-icon :size="22"><Bell /></el-icon>
      </div>
      <div class="card-body">
        <div class="card-label">近期告警</div>
        <div
          v-for="fault in recentFaults"
          :key="fault.id"
          class="alert-item"
          @click="windowStore.openWindow('FaultHistory', '故障记录')"
        >
          <span
            class="alert-dot"
            :class="fault.severity === 'critical' ? 'critical' : fault.severity === 'major' ? 'major' : 'minor'"
          />
          <span class="alert-type">{{ fault.faultType }}</span>
          <span class="alert-time">{{ fault.detectedAt?.slice(5, 10) }}</span>
        </div>
      </div>
    </div>

    <!-- Quick Links Panel -->
    <div class="info-card quick-links-card">
      <div class="card-body">
        <div class="quick-links">
          <div class="quick-link" @click="windowStore.openWindow('ApprovalWorkflow', '审批流程')">
            <el-icon :size="18"><DocumentChecked /></el-icon>
            <span>方案审批</span>
          </div>
          <div class="quick-link" @click="windowStore.openWindow('SpareParts', '备件管理')">
            <el-icon :size="18"><Box /></el-icon>
            <span>备件管理</span>
          </div>
          <div class="quick-link" @click="windowStore.openWindow('SOPList', 'SOP库')">
            <el-icon :size="18"><List /></el-icon>
            <span>SOP库</span>
          </div>
          <div class="quick-link" @click="windowStore.openWindow('CourseList', '培训课程')">
            <el-icon :size="18"><Reading /></el-icon>
            <span>培训课程</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useEquipmentStore } from '@/stores/equipmentStore'
import { useSchedulingStore } from '@/stores/schedulingStore'
import { useWindowStore } from '@/stores/windowStore'

const equipmentStore = useEquipmentStore()
const schedulingStore = useSchedulingStore()
const windowStore = useWindowStore()

const recentFaults = computed(() =>
  equipmentStore.faultRecords.slice(0, 3)
)

const healthColor = computed(() => {
  const score = equipmentStore.equipment?.healthScore
  if (score === undefined || score === null) return ''
  if (score >= 85) return 'good'
  if (score >= 70) return 'warn'
  return 'bad'
})

onMounted(async () => {
  await Promise.all([
    equipmentStore.fetchEquipment(),
    equipmentStore.fetchFaultRecords(),
    schedulingStore.fetchTasks(),
  ])
})
</script>

<style lang="scss" scoped>
.info-panels {
  position: fixed;
  right: 16px;
  top: 72px;
  bottom: 56px;
  width: 240px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  z-index: 10;
  pointer-events: none;

  > * {
    pointer-events: auto;
  }
}

.info-card {
  background: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border: 1px solid var(--glass-border);
  border-radius: var(--panel-radius);
  padding: 14px;
  color: var(--text-primary);
  box-shadow: var(--glass-shadow);
  cursor: pointer;
  transition: transform 0.2s, background 0.2s;

  &:hover {
    background: var(--glass-bg-strong);
    transform: translateX(-2px);
  }
}

.card-icon {
  color: var(--color-primary-light);
  margin-bottom: 6px;
}

.card-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.health-value {
  font-size: 32px;
  font-weight: 700;
  font-family: 'DIN', 'Courier New', monospace;

  &.good { color: var(--color-success); }
  &.warn { color: var(--color-warning); }
  &.bad { color: var(--color-danger); }
}

.task-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.task-bar-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.task-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;

  &.todo { background: #909399; }
  &.progress { background: #409EFF; }
  &.done { background: #2E7D32; }
}

.task-num {
  margin-left: auto;
  font-weight: 600;
  font-family: 'DIN', 'Courier New', monospace;
}

.alert-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  font-size: 12px;
  border-bottom: 1px solid var(--glass-border);

  &:last-child { border-bottom: none; }
}

.alert-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;

  &.critical { background: #C0392B; }
  &.major { background: #E67E22; }
  &.minor { background: #F1C40F; }
}

.alert-time {
  margin-left: auto;
  color: var(--text-secondary);
  font-family: 'DIN', 'Courier New', monospace;
}

.quick-links {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.quick-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 4px;
  border-radius: 8px;
  color: var(--text-secondary);
  font-size: 11px;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    background: rgba(79, 195, 247, 0.1);
    color: var(--color-primary-light);
  }
}
</style>
