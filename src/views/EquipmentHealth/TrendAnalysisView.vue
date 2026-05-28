<template>
  <div class="page-container">
    <div class="page-header">
      <h2>趋势分析</h2>
    </div>

    <div v-if="equipmentStore.loading" v-loading="true" style="height:400px" />

    <template v-else>
      <ChartCard title="健康评分趋势（近30天）" :option="scoreTrendOption" :ready="ready" :height="320" />
      <div style="margin-top:20px" />
      <ChartCard title="关键参数趋势" :option="paramsTrendOption" :ready="ready" :height="320" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useEquipmentStore } from '@/stores/equipmentStore'
import { useChartOptions } from '@/composables/useChartOptions'
import ChartCard from '@/views/components/ChartCard.vue'

const equipmentStore = useEquipmentStore()
const { createLineChart } = useChartOptions()
const ready = ref(false)

const scoreTrendOption = computed(() => {
  const records = equipmentStore.healthRecords.slice(0, 30).reverse()
  return createLineChart(
    records.map((r) => r.timestamp.slice(5, 10)),
    [{ name: '健康评分', data: records.map((r) => r.overallScore), color: '#1B3A5C' }]
  )
})

const paramsTrendOption = computed(() => {
  const records = equipmentStore.healthRecords.slice(0, 30).reverse()
  if (records.length === 0) return {}
  // Get metric names from first record
  const metricNames = records[0]?.metrics.map((m) => m.name) || []
  const colors = ['#1B3A5C', '#E67E22', '#2E7D32', '#C0392B', '#409EFF', '#26A69A']
  return createLineChart(
    records.map((r) => r.timestamp.slice(5, 10)),
    metricNames.map((name, i) => ({
      name,
      data: records.map((r) => r.metrics.find((m) => m.name === name)?.value ?? 0),
      color: colors[i % colors.length],
    }))
  )
})

onMounted(async () => {
  await equipmentStore.fetchHealthRecords()
  ready.value = true
})
</script>
