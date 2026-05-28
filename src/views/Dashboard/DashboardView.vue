<template>
  <div class="page-container">
    <div class="page-header">
      <h2>工作台</h2>
      <span class="subtitle">装备维修保障总览</span>
    </div>

    <!-- Stat Cards -->
    <div class="stat-cards-row">
      <StatCard icon="Monitor" label="装备健康评分" :value="equipmentStore.equipment?.healthScore ?? '--'" type="primary"
        :trend="2" @click="$router.push('/equipment/health')" />
      <StatCard icon="Document" label="待审批方案" :value="planStore.pendingApprovalCount" type="warning"
        @click="$router.push('/plan/approval')" />
      <StatCard icon="Calendar" label="进行中任务" :value="schedulingStore.inProgressTasks.length" type="info"
        @click="$router.push('/scheduling/tasks')" />
      <StatCard icon="Box" label="低库存备件" :value="resourceStore.lowStockParts.length" type="danger"
        @click="$router.push('/resource/spare-parts')" />
      <StatCard icon="Reading" label="培训课程" :value="trainingStore.publishedCourses.length" type="success"
        @click="$router.push('/training/courses')" />
      <StatCard icon="List" label="SOP文档" :value="procedureStore.sops.length" type="primary"
        @click="$router.push('/procedure/sop-list')" />
    </div>

    <!-- Charts Row -->
    <div class="two-col">
      <ChartCard title="健康评分趋势（近15天）" :option="healthTrendOption" :ready="healthReady" :height="280" />
      <ChartCard title="维修任务分布" :option="taskDistOption" :ready="taskReady" :height="280" />
    </div>

    <!-- Bottom Row -->
    <div class="two-col">
      <div class="card-wrapper">
        <div class="section-title">近期任务</div>
        <el-table :data="schedulingStore.tasks.slice(0, 5)" size="small" style="width: 100%">
          <el-table-column prop="title" label="任务名称" min-width="140" />
          <el-table-column prop="assigneeName" label="负责人" width="80" />
          <el-table-column label="状态" width="80">
            <template #default="{ row }">
              <StatusTag category="task" :status="row.status" size="small" />
            </template>
          </el-table-column>
        </el-table>
        <el-button type="primary" link class="view-all" @click="$router.push('/scheduling/tasks')">查看全部 →</el-button>
      </div>
      <div class="card-wrapper">
        <div class="section-title">待审批方案</div>
        <el-table :data="pendingPlans.slice(0, 5)" size="small" style="width: 100%">
          <el-table-column prop="title" label="方案名称" min-width="140" />
          <el-table-column prop="createdBy" label="提交人" width="80" />
          <el-table-column label="优先级" width="80">
            <template #default="{ row }">
              <StatusTag category="priority" :status="row.priority" size="small" />
            </template>
          </el-table-column>
        </el-table>
        <el-button type="primary" link class="view-all" @click="$router.push('/plan/approval')">查看全部 →</el-button>
      </div>
    </div>

    <!-- Recent Faults -->
    <div class="card-wrapper">
      <div class="section-title">近期故障告警</div>
      <el-table :data="equipmentStore.faultRecords.slice(0, 5)" size="small" style="width: 100%">
        <el-table-column prop="faultType" label="故障类型" width="140" />
        <el-table-column prop="description" label="描述" min-width="200" />
        <el-table-column label="严重程度" width="90">
          <template #default="{ row }">
            <el-tag :type="row.severity === 'critical' ? 'danger' : row.severity === 'major' ? 'warning' : ''" size="small">
              {{ row.severity === 'critical' ? '严重' : row.severity === 'major' ? '重要' : '一般' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="detectedAt" label="发现时间" width="160" />
        <el-table-column prop="resolvedAt" label="解决时间" width="160" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useEquipmentStore } from '@/stores/equipmentStore'
import { usePlanStore } from '@/stores/planStore'
import { useResourceStore } from '@/stores/resourceStore'
import { useProcedureStore } from '@/stores/procedureStore'
import { useSchedulingStore } from '@/stores/schedulingStore'
import { useTrainingStore } from '@/stores/trainingStore'
import { useChartOptions } from '@/composables/useChartOptions'
import StatCard from '@/views/components/StatCard.vue'
import StatusTag from '@/views/components/StatusTag.vue'
import ChartCard from '@/views/components/ChartCard.vue'
import { PlanStatus } from '@/types'

const equipmentStore = useEquipmentStore()
const planStore = usePlanStore()
const resourceStore = useResourceStore()
const procedureStore = useProcedureStore()
const schedulingStore = useSchedulingStore()
const trainingStore = useTrainingStore()
const { createLineChart, createPieChart } = useChartOptions()

const healthReady = ref(false)
const taskReady = ref(false)

const pendingPlans = computed(() =>
  planStore.plans.filter((p) => p.status === PlanStatus.PENDING)
)

const healthTrendOption = computed(() => {
  const trend = equipmentStore.healthTrend
  return createLineChart(
    trend.map((t) => t.date.slice(5)),
    [{ name: '健康评分', data: trend.map((t) => t.score), color: '#1B3A5C' }]
  )
})

const taskDistOption = computed(() =>
  createPieChart([
    { name: '待办', value: schedulingStore.todoTasks.length, color: '#909399' },
    { name: '进行中', value: schedulingStore.inProgressTasks.length, color: '#409EFF' },
    { name: '已完成', value: schedulingStore.completedTasks.length, color: '#2E7D32' },
  ])
)

onMounted(async () => {
  await Promise.all([
    equipmentStore.fetchEquipment(),
    equipmentStore.fetchFaultRecords(),
    equipmentStore.fetchHealthRecords(),
    planStore.fetchPlans(),
    resourceStore.fetchPersonnel(),
    resourceStore.fetchSpareParts(),
    procedureStore.fetchSOPs(),
    schedulingStore.fetchSchedules(),
    schedulingStore.fetchTasks(),
    trainingStore.fetchCourses(),
  ])
  healthReady.value = true
  taskReady.value = true
})
</script>

<style lang="scss" scoped>
.subtitle { font-size: 13px; color: var(--text-secondary); }
.view-all { margin-top: 12px; float: right; }
</style>
