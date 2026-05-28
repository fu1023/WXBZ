<template>
  <div class="page-container">
    <div class="page-header">
      <h2>故障预测</h2>
      <span class="subtitle">基于运行数据和历史故障的智能预测</span>
    </div>

    <div v-if="equipmentStore.loading" v-loading="true" style="height:400px" />

    <template v-else>
      <div class="prediction-grid">
        <div v-for="p in equipmentStore.predictions" :key="p.id" class="prediction-card card-wrapper">
          <div class="prediction-header">
            <h3>{{ p.predictedFaultType }}</h3>
            <el-tag :type="p.probability > 0.6 ? 'danger' : 'warning'">
              概率 {{ (p.probability * 100).toFixed(0) }}%
            </el-tag>
          </div>
          <div class="prediction-body">
            <div class="prediction-row">
              <span class="label">预测时间窗口</span>
              <span class="value">{{ p.predictedTimeframe }}</span>
            </div>
            <div class="prediction-row">
              <span class="label">置信度</span>
              <el-progress :percentage="Math.round(p.confidence * 100)" :stroke-width="8" :color="p.confidence > 0.8 ? '#2E7D32' : '#E67E22'" />
            </div>
            <div class="prediction-row">
              <span class="label">贡献因素</span>
              <div class="factors">
                <el-tag v-for="f in p.contributingFactors" :key="f" size="small" style="margin:2px">{{ f }}</el-tag>
              </div>
            </div>
            <div class="prediction-row">
              <span class="label">建议措施</span>
              <span class="value highlight">{{ p.recommendedAction }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="equipmentStore.predictions.length === 0" class="card-wrapper" style="text-align:center;padding:60px;color:var(--text-secondary)">
        暂无故障预测数据
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useEquipmentStore } from '@/stores/equipmentStore'

const equipmentStore = useEquipmentStore()

onMounted(() => equipmentStore.fetchPredictions())
</script>

<style lang="scss" scoped>
.subtitle { font-size:13px; color:var(--text-secondary); }
.prediction-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap: 20px; }
.prediction-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 16px;
  h3 { font-size: 16px; font-weight: 600; }
}
.prediction-row { margin-bottom: 14px; }
.prediction-row .label { display: block; font-size: 13px; color: var(--text-secondary); margin-bottom: 4px; }
.prediction-row .value { font-size: 14px; color: var(--text-primary); }
.prediction-row .value.highlight { color: var(--color-primary); font-weight: 600; }
.factors { display: flex; flex-wrap: wrap; gap: 4px; }
</style>
