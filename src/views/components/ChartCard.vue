<template>
  <div class="chart-card card-wrapper">
    <div class="chart-card-header">
      <h3>{{ title }}</h3>
      <slot name="actions" />
    </div>
    <div class="chart-card-body" :style="{ height: height + 'px' }">
      <v-chart v-if="ready" :option="option" autoresize />
      <div v-else class="chart-loading">
        <el-icon class="is-loading" :size="24"><Loading /></el-icon>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, BarChart, PieChart, GaugeChart, RadarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, TitleComponent, LegendComponent } from 'echarts/components'
import { Loading } from '@element-plus/icons-vue'

use([CanvasRenderer, LineChart, BarChart, PieChart, GaugeChart, RadarChart, GridComponent, TooltipComponent, TitleComponent, LegendComponent])

const props = withDefaults(defineProps<{
  title: string
  option: EChartsOption
  height?: number
  ready?: boolean
}>(), { height: 300, ready: true })
</script>

<style lang="scss" scoped>
.chart-card { margin-bottom: 0; }
.chart-card-header {
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;
  h3 { font-size: 15px; font-weight: 600; color: var(--text-primary); }
}
.chart-loading {
  height: 100%; display: flex; align-items: center; justify-content: center; color: var(--text-secondary);
}
</style>
