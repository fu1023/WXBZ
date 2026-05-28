<template>
  <div class="page-container">
    <div class="page-header">
      <h2>技能考核</h2>
      <el-button type="primary" :icon="Plus" @click="dialogVisible = true">新增考核</el-button>
    </div>

    <div class="card-wrapper">
      <el-table :data="trainingStore.assessments" v-loading="trainingStore.loading" stripe>
        <el-table-column prop="personnelName" label="人员" width="80" />
        <el-table-column prop="courseTitle" label="课程" min-width="180" />
        <el-table-column label="类型" width="80">
          <template #default="{ row }">{{ row.type === 'theory' ? '理论' : row.type === 'practical' ? '实操' : '综合' }}</template>
        </el-table-column>
        <el-table-column label="成绩" width="100">
          <template #default="{ row }">
            <span :style="{ color: row.percentage >= 90 ? '#2E7D32' : row.percentage >= 60 ? '#E67E22' : '#C0392B', fontWeight: 600 }">
              {{ row.score }}/{{ row.maxScore }} ({{ row.percentage }}%)
            </span>
          </template>
        </el-table-column>
        <el-table-column label="等级" width="80">
          <template #default="{ row }">
            <el-tag :type="row.grade === 'excellent' ? 'success' : row.grade === 'good' ? 'primary' : row.grade === 'pass' ? 'warning' : 'danger'" size="small">
              {{ row.grade === 'excellent' ? '优秀' : row.grade === 'good' ? '良好' : row.grade === 'pass' ? '及格' : '不及格' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="evaluator" label="考核人" width="80" />
        <el-table-column prop="takenAt" label="考核日期" width="110" />
        <el-table-column label="操作" width="80" fixed="right">
          <template #default="{ row }">
            <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" title="新增考核" width="480px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="人员">
          <el-select v-model="form.personnelId" filterable>
            <el-option v-for="p in resourceStore.personnel" :key="p.id" :label="p.name" :value="p.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="课程">
          <el-select v-model="form.courseId" filterable>
            <el-option v-for="c in trainingStore.courses" :key="c.id" :label="c.title" :value="c.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="form.type">
            <el-option label="理论" value="theory" /><el-option label="实操" value="practical" /><el-option label="综合" value="comprehensive" />
          </el-select>
        </el-form-item>
        <el-form-item label="分数"><el-input-number v-model="form.score" :min="0" :max="100" /></el-form-item>
        <el-form-item label="考核人"><el-input v-model="form.evaluator" /></el-form-item>
        <el-form-item label="备注"><el-input v-model="form.remarks" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, onMounted } from 'vue'
import { useTrainingStore } from '@/stores/trainingStore'
import { useResourceStore } from '@/stores/resourceStore'
import { Plus } from '@element-plus/icons-vue'

const trainingStore = useTrainingStore()
const resourceStore = useResourceStore()
const dialogVisible = ref(false)

const form = reactive({
  personnelId: '', courseId: '', type: 'theory' as string,
  score: 85, evaluator: '', remarks: '',
})

async function handleSave() {
  const p = resourceStore.personnel.find((x) => x.id === form.personnelId)
  const c = trainingStore.courses.find((x) => x.id === form.courseId)
  const grade = form.score >= 90 ? 'excellent' : form.score >= 75 ? 'good' : form.score >= 60 ? 'pass' : 'fail'
  await trainingStore.createAssessment({
    personnelId: form.personnelId, personnelName: p?.name || '',
    courseId: form.courseId, courseTitle: c?.title || '',
    type: form.type as any, score: form.score, maxScore: 100,
    percentage: form.score, grade: grade as any, status: 'completed' as const,
    evaluator: form.evaluator, remarks: form.remarks,
  })
  dialogVisible.value = false
}

async function handleDelete(row: any) {
  // assessments are stored in Dexie, simplified delete
  trainingStore.assessments = trainingStore.assessments.filter((a: any) => a.id !== row.id)
}

onMounted(async () => {
  await Promise.all([trainingStore.fetchCourses(), trainingStore.fetchAssessments(), resourceStore.fetchPersonnel()])
})
</script>
