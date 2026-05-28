<template>
  <div class="page-container">
    <div class="page-header">
      <h2>装备健康状态</h2>
    </div>

    <div v-if="equipmentStore.loading" v-loading="true" style="height: 400px" />

    <template v-else-if="equipmentStore.equipment">
      <!-- Equipment Info -->
      <div class="card-wrapper" style="margin-bottom: 20px">
        <el-descriptions :column="3" border>
          <el-descriptions-item label="装备名称">{{ equipmentStore.equipment.name }}</el-descriptions-item>
          <el-descriptions-item label="型号">{{ equipmentStore.equipment.model }}</el-descriptions-item>
          <el-descriptions-item label="编号">{{ equipmentStore.equipment.serialNumber }}</el-descriptions-item>
          <el-descriptions-item label="类别">{{ equipmentStore.equipment.category }}</el-descriptions-item>
          <el-descriptions-item label="部署位置">{{ equipmentStore.equipment.location }}</el-descriptions-item>
          <el-descriptions-item label="所属单位">{{ equipmentStore.equipment.unit }}</el-descriptions-item>
          <el-descriptions-item label="当前状态">
            <StatusTag category="equipment" :status="equipmentStore.equipment.status" />
          </el-descriptions-item>
          <el-descriptions-item label="安装日期">{{ equipmentStore.equipment.installDate }}</el-descriptions-item>
          <el-descriptions-item label="上次维护">{{ equipmentStore.equipment.lastMaintenanceDate }}</el-descriptions-item>
          <el-descriptions-item label="下次维护">{{ equipmentStore.equipment.nextMaintenanceDate }}</el-descriptions-item>
          <el-descriptions-item label="设计寿命">{{ equipmentStore.equipment.serviceLife }}年</el-descriptions-item>
          <el-descriptions-item label="运行时长">{{ equipmentStore.equipment.usageHours.toLocaleString() }}小时</el-descriptions-item>
          <el-descriptions-item label="制造商">{{ equipmentStore.equipment.manufacturer }}</el-descriptions-item>
        </el-descriptions>
      </div>

      <!-- Health Gauge + Parameters -->
      <div class="two-col">
        <ChartCard title="健康评分" :option="gaugeOption" :ready="true" :height="300" />
        <div class="card-wrapper">
          <div class="section-title">关键参数监测</div>
          <div v-for="p in equipmentStore.equipment.parameters" :key="p.name" class="param-item">
            <div class="param-header">
              <span class="param-name">{{ p.name }}</span>
              <span class="param-value">{{ p.value }} {{ p.unit }}</span>
            </div>
            <el-progress
              :percentage="Math.round(((p.value - p.thresholdMin) / (p.thresholdMax - p.thresholdMin)) * 100)"
              :color="p.value > p.thresholdMax * 0.85 || p.value < p.thresholdMin * 1.15 ? '#C0392B' : '#2E7D32'"
              :show-text="false"
              :stroke-width="8"
            />
            <div class="param-range">正常范围: {{ p.normalRange }}</div>
          </div>
        </div>
      </div>

      <!-- Recent Health Records -->
      <div class="card-wrapper" style="margin-top: 20px">
        <div class="section-title">近期健康记录</div>
        <el-table :data="equipmentStore.healthRecords.slice(0, 10)" size="small">
          <el-table-column prop="timestamp" label="记录时间" width="170" />
          <el-table-column prop="overallScore" label="健康评分" width="100">
            <template #default="{ row }">
              <span :style="{ color: row.overallScore >= 85 ? '#2E7D32' : row.overallScore >= 70 ? '#E67E22' : '#C0392B', fontWeight: 600 }">
                {{ row.overallScore }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="各指标" min-width="300">
            <template #default="{ row }">
              <div style="display:flex;gap:12px;flex-wrap:wrap">
                <el-tag v-for="m in row.metrics" :key="m.name" size="small"
                  :type="m.status === 'alarm' ? 'danger' : m.status === 'warning' ? 'warning' : ''">
                  {{ m.name }}: {{ m.value }}{{ m.unit }}
                </el-tag>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </template>

    <div v-else class="card-wrapper" style="text-align:center;padding:60px;color:var(--text-secondary)">
      暂无装备数据
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useEquipmentStore } from '@/stores/equipmentStore'
import { useChartOptions } from '@/composables/useChartOptions'
import StatusTag from '@/views/components/StatusTag.vue'
import ChartCard from '@/views/components/ChartCard.vue'

const equipmentStore = useEquipmentStore()
const { createGaugeChart } = useChartOptions()

const gaugeOption = computed(() =>
  createGaugeChart(equipmentStore.equipment?.healthScore ?? 0, 0, 100, '健康评分')
)

onMounted(async () => {
  await Promise.all([
    equipmentStore.fetchEquipment(),
    equipmentStore.fetchHealthRecords(),
  ])
})
</script>

<style lang="scss" scoped>
.param-item { margin-bottom: 16px; }
.param-header { display: flex; justify-content: space-between; margin-bottom: 4px; }
.param-name { font-weight: 500; color: var(--text-primary); }
.param-value { font-weight: 600; color: var(--color-primary); }
.param-range { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
</style>
