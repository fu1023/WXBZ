<template>
  <div class="page-container">
    <div class="page-header">
      <h2>方案模板</h2>
    </div>

    <div class="template-grid">
      <div v-for="tpl in planStore.templates" :key="tpl.id" class="card-wrapper template-card">
        <h3>{{ tpl.name }}</h3>
        <p class="desc">{{ tpl.description }}</p>
        <div class="meta">
          <el-tag size="small">{{ tpl.planType === 'preventive' ? '预防性' : '修复性' }}</el-tag>
          <span>版本 {{ tpl.version }}</span>
          <span>{{ tpl.steps.length }}个步骤</span>
          <span>{{ tpl.estimatedDuration }}分钟</span>
        </div>
        <div style="margin-top:12px">
          <el-button size="small" type="primary" @click="useTemplate(tpl)">使用此模板</el-button>
          <el-button size="small" @click="$router.push(`/plan/templates/edit/${tpl.id}`)">编辑</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePlanStore } from '@/stores/planStore'
import { MAIN_EQUIPMENT_ID, mainEquipment } from '@/api/mock-data'
import { ElMessage } from 'element-plus'

const router = useRouter()
const planStore = usePlanStore()

async function useTemplate(tpl: any) {
  const plan = await planStore.createPlan({
    title: `${tpl.name} - ${new Date().toLocaleDateString('zh')}`,
    planType: tpl.planType,
    equipmentId: MAIN_EQUIPMENT_ID,
    equipmentName: mainEquipment.name,
    steps: tpl.steps.map((s: any) => ({ ...s })),
    requiredResources: tpl.requiredResources.map((r: any) => ({ ...r })),
    estimatedDuration: tpl.estimatedDuration,
    templateId: tpl.id,
  })
  if (plan) {
    ElMessage.success('已从模板创建方案')
    router.push(`/plan/edit/${plan.id}`)
  }
}

onMounted(() => planStore.fetchTemplates())
</script>

<style lang="scss" scoped>
.template-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
.template-card h3 { font-size: 15px; margin-bottom: 8px; }
.template-card .desc { font-size: 13px; color: var(--text-secondary); margin-bottom: 10px; }
.template-card .meta { display: flex; gap: 12px; align-items: center; font-size: 12px; color: var(--text-secondary); }
</style>
