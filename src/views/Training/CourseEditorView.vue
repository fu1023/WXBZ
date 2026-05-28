<template>
  <div class="page-container">
    <div class="page-header">
      <h2>{{ isEdit ? '编辑课程' : '新建课程' }}</h2>
    </div>

    <div class="card-wrapper" style="max-width:700px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="课程标题"><el-input v-model="form.title" /></el-form-item>
        <el-form-item label="类别">
          <el-select v-model="form.category">
            <el-option label="理论培训" value="theory" /><el-option label="实操培训" value="practical" />
            <el-option label="模拟训练" value="simulation" /><el-option label="综合培训" value="combined" />
          </el-select>
        </el-form-item>
        <el-form-item label="讲师"><el-input v-model="form.instructor" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" :rows="3" /></el-form-item>
        <el-form-item label="总时长(分钟)"><el-input-number v-model="form.duration" :min="0" /></el-form-item>
        <el-form-item label="最大人数"><el-input-number v-model="form.maxStudents" :min="1" /></el-form-item>
        <el-form-item label="课程目标">
          <el-input v-model="objInput" placeholder="输入目标后按回车" @keyup.enter="addObj" />
          <div style="margin-top:4px">
            <el-tag v-for="(o, i) in form.objectives" :key="i" closable @close="form.objectives.splice(i, 1)" style="margin:2px">{{ o }}</el-tag>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存</el-button>
          <el-button @click="$router.back()">取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTrainingStore } from '@/stores/trainingStore'

const route = useRoute(); const router = useRouter()
const trainingStore = useTrainingStore()
const isEdit = computed(() => !!route.params.id && route.path.includes('edit'))
const objInput = ref('')

const form = reactive({
  title: '', category: 'theory' as string, instructor: '', description: '',
  duration: 180, maxStudents: 10, objectives: [] as string[],
})

function addObj() {
  if (objInput.value.trim()) { form.objectives.push(objInput.value.trim()); objInput.value = '' }
}

async function handleSave() {
  if (isEdit.value) {
    await trainingStore.updateCourse(route.params.id as string, { ...form })
  } else {
    await trainingStore.createCourse({ ...form, content: [], prerequisites: [], equipmentTypes: ['雷达系统'], materials: [], status: 'published' as const, enrolledCount: 0, completionRate: 0 })
  }
  router.push('/training/courses')
}

onMounted(async () => {
  if (isEdit.value) {
    const c = await trainingStore.fetchCourseById(route.params.id as string)
    if (c) Object.assign(form, { title: c.title, category: c.category, instructor: c.instructor, description: c.description, duration: c.duration, maxStudents: c.maxStudents, objectives: [...c.objectives] })
  }
})
</script>
