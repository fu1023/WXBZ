<template>
  <div class="page-container">
    <div class="page-header">
      <h2>SOP详情</h2>
      <div>
        <el-button type="success" @click="$router.push(`/procedure/guide/${sop?.id}`)">开始操作指引</el-button>
        <el-button @click="$router.back()">返回</el-button>
      </div>
    </div>

    <div v-if="sop" class="card-wrapper" style="margin-bottom:16px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="编号">{{ sop.code }}</el-descriptions-item>
        <el-descriptions-item label="标题">{{ sop.title }}</el-descriptions-item>
        <el-descriptions-item label="版本">{{ sop.version }}</el-descriptions-item>
        <el-descriptions-item label="类别">{{ sop.category }}</el-descriptions-item>
        <el-descriptions-item label="难度">
          <el-tag :type="sop.difficulty === 'advanced' ? 'danger' : 'warning'">{{ sop.difficulty === 'beginner' ? '初级' : sop.difficulty === 'intermediate' ? '中级' : '高级' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="预计耗时">{{ sop.estimatedDuration }}分钟</el-descriptions-item>
        <el-descriptions-item label="描述" :span="2">{{ sop.description }}</el-descriptions-item>
        <el-descriptions-item label="前置条件" :span="2">
          <el-tag v-for="(p, i) in sop.prerequisites" :key="i" style="margin:2px">{{ p }}</el-tag>
        </el-descriptions-item>
      </el-descriptions>
    </div>

    <div v-if="sop" class="card-wrapper">
      <div class="section-title">操作步骤</div>
      <el-timeline>
        <el-timeline-item v-for="s in sop.steps" :key="s.id" :timestamp="`${s.duration}分钟`" placement="top"
          :color="s.warningLevel === 'danger' ? '#C0392B' : s.warningLevel === 'warning' ? '#E67E22' : '#409EFF'">
          <el-card shadow="hover">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <h4>步骤{{ s.stepNumber }}: {{ s.title }}</h4>
              <el-tag v-if="s.warningLevel !== 'none'" :type="s.warningLevel === 'danger' ? 'danger' : 'warning'" size="small">
                {{ s.warningLevel === 'danger' ? '危险' : s.warningLevel === 'warning' ? '警告' : '注意' }}
              </el-tag>
            </div>
            <p style="color:var(--text-secondary);margin-top:8px;white-space:pre-line">{{ s.description }}</p>
            <div v-if="s.safetyNotes.length > 0" style="margin-top:8px">
              <el-tag v-for="(n, j) in s.safetyNotes" :key="j" type="danger" size="small" style="margin:2px" effect="plain">安全: {{ n }}</el-tag>
            </div>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProcedureStore } from '@/stores/procedureStore'
import type { SOP } from '@/types'

const route = useRoute()
const procedureStore = useProcedureStore()
const sop = ref<SOP | null>(null)

onMounted(async () => {
  sop.value = await procedureStore.fetchSOPById(route.params.id as string)
})
</script>
