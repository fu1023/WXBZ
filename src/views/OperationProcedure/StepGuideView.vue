<template>
  <div class="page-container">
    <div class="page-header">
      <h2>操作指引</h2>
      <span class="subtitle">{{ procedureStore.currentSOP?.title }}</span>
    </div>

    <div v-if="!procedureStore.activeGuide" style="text-align:center;padding:60px;color:var(--text-secondary)">
      指引未启动
    </div>

    <template v-else>
      <div class="card-wrapper guide-container">
        <!-- Progress -->
        <el-progress :percentage="progress" :stroke-width="10" :color="progressColor" style="margin-bottom:24px" />

        <div class="guide-step" v-if="currentStep">
          <div class="step-badge" :class="`warn-${currentStep.warningLevel}`">
            步骤 {{ currentStep.stepNumber }}
          </div>

          <h3 style="margin:16px 0">{{ currentStep.title }}</h3>

          <div class="step-description" v-html="currentStep.description.replace(/\n/g, '<br>')" />

          <div v-if="currentStep.safetyNotes.length > 0" class="safety-box">
            <h4>安全注意事项</h4>
            <ul>
              <li v-for="n in currentStep.safetyNotes" :key="n">{{ n }}</li>
            </ul>
          </div>

          <div v-if="currentStep.requiredTools.length > 0" style="margin:16px 0">
            <h4>所需工具</h4>
            <el-tag v-for="t in currentStep.requiredTools" :key="t" style="margin:2px">{{ t }}</el-tag>
          </div>

          <div style="margin-top:24px;display:flex;justify-content:space-between;align-items:center">
            <div>
              <span style="color:var(--text-secondary)">预计耗时: {{ currentStep.duration }}分钟</span>
            </div>
            <div style="display:flex;gap:8px">
              <el-button @click="procedureStore.previousStep()" :disabled="procedureStore.activeGuide!.currentStep <= 0">上一步</el-button>
              <el-button type="primary" @click="procedureStore.nextStep()"
                :disabled="procedureStore.activeGuide!.currentStep >= (procedureStore.currentSOP?.steps.length ?? 0) - 1">
                下一步
              </el-button>
              <el-button type="danger" @click="stopGuide">结束指引</el-button>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProcedureStore } from '@/stores/procedureStore'

const route = useRoute(); const router = useRouter()
const procedureStore = useProcedureStore()

const currentStep = computed(() => procedureStore.currentGuideStep())
const progress = computed(() => procedureStore.guideProgress())

const progressColor = computed(() => {
  const p = progress.value
  if (p < 35) return '#909399'
  if (p < 70) return '#E67E22'
  return '#2E7D32'
})

function stopGuide() {
  procedureStore.stopGuide()
  router.push('/procedure/sop-list')
}

onMounted(async () => {
  await procedureStore.fetchSOPById(route.params.id as string)
  procedureStore.startGuide(route.params.id as string)
})

onUnmounted(() => procedureStore.stopGuide())
</script>

<style lang="scss" scoped>
.subtitle { font-size:13px; color:var(--text-secondary); margin-left:12px; }
.guide-container { max-width:800px; margin:0 auto; }
.step-badge {
  display: inline-block; padding: 4px 16px; border-radius: 20px; color: #fff; font-weight: 600; font-size: 14px; background: #409EFF;
  &.warn-caution { background: #E67E22; }
  &.warn-warning { background: #E67E22; }
  &.warn-danger { background: #C0392B; }
}
.step-description { line-height: 1.8; font-size: 15px; }
.safety-box {
  background: #FFF3E0; border: 1px solid #FFE0B2; border-radius: 8px; padding: 12px 16px; margin: 16px 0;
  h4 { color: #E65100; margin-bottom: 8px; }
  li { font-size: 13px; color: #BF360C; margin-bottom: 4px; }
}
</style>
