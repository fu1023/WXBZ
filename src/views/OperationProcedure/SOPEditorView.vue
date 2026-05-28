<template>
  <div class="page-container">
    <div class="page-header">
      <h2>{{ isEdit ? '编辑SOP' : '新建SOP' }}</h2>
    </div>

    <div class="card-wrapper" style="max-width:800px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="SOP标题"><el-input v-model="form.title" /></el-form-item>
        <el-form-item label="类别"><el-input v-model="form.category" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" :rows="3" /></el-form-item>
        <el-form-item label="难度">
          <el-select v-model="form.difficulty">
            <el-option label="初级" value="beginner" /><el-option label="中级" value="intermediate" /><el-option label="高级" value="advanced" />
          </el-select>
        </el-form-item>
        <el-form-item label="预估耗时(分钟)"><el-input-number v-model="form.estimatedDuration" :min="0" /></el-form-item>
        <el-form-item label="前置条件">
          <el-input v-model="prereqInput" placeholder="输入后按回车添加" @keyup.enter="addPrereq" />
          <div style="margin-top:4px">
            <el-tag v-for="(p, i) in form.prerequisites" :key="i" closable @close="form.prerequisites.splice(i, 1)" style="margin:2px">{{ p }}</el-tag>
          </div>
        </el-form-item>

        <el-divider>操作步骤</el-divider>
        <div v-for="(s, i) in form.steps" :key="i" class="step-card">
          <div class="step-header">
            <span>步骤 {{ i + 1 }}</span>
            <el-button link type="danger" size="small" @click="form.steps.splice(i, 1)">删除</el-button>
          </div>
          <el-form-item label="标题"><el-input v-model="s.title" /></el-form-item>
          <el-form-item label="描述"><el-input v-model="s.description" type="textarea" :rows="2" /></el-form-item>
          <el-form-item label="耗时(分钟)"><el-input-number v-model="s.duration" :min="0" size="small" /></el-form-item>
          <el-form-item label="警告级别">
            <el-select v-model="s.warningLevel" size="small">
              <el-option label="无" value="none" /><el-option label="注意" value="caution" />
              <el-option label="警告" value="warning" /><el-option label="危险" value="danger" />
            </el-select>
          </el-form-item>
        </div>
        <el-button :icon="Plus" @click="addStep" style="margin-bottom:16px">添加步骤</el-button>

        <el-form-item>
          <el-button type="primary" @click="handleSave">保存</el-button>
          <el-button @click="$router.back()">取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProcedureStore } from '@/stores/procedureStore'
import { generateId } from '@/utils/helpers'
import { Plus } from '@element-plus/icons-vue'

const route = useRoute(); const router = useRouter()
const procedureStore = useProcedureStore()
const isEdit = computed(() => !!route.params.id && route.path.includes('edit'))
const prereqInput = ref('')

const form = reactive({
  title: '', category: '预防性维修', description: '', difficulty: 'intermediate' as string,
  estimatedDuration: 60, prerequisites: [] as string[],
  steps: [] as any[],
})

function addPrereq() {
  if (prereqInput.value.trim()) { form.prerequisites.push(prereqInput.value.trim()); prereqInput.value = '' }
}

function addStep() {
  form.steps.push({
    id: generateId(), stepNumber: form.steps.length + 1, title: '', description: '',
    duration: 15, imageUrls: [], requiredTools: [], safetyNotes: [], warningLevel: 'none',
  })
}

async function handleSave() {
  const data = { ...form, equipmentType: '雷达系统', status: 'published' as const, author: '当前用户', steps: form.steps.map((s: any, i: number) => ({ ...s, stepNumber: i + 1 })) }
  if (isEdit.value) {
    await procedureStore.updateSOP(route.params.id as string, data)
  } else {
    await procedureStore.createSOP(data)
  }
  router.push('/procedure/sop-list')
}

onMounted(async () => {
  if (isEdit.value) {
    const sop = await procedureStore.fetchSOPById(route.params.id as string)
    if (sop) Object.assign(form, { title: sop.title, category: sop.category, description: sop.description, difficulty: sop.difficulty, estimatedDuration: sop.estimatedDuration, prerequisites: [...sop.prerequisites], steps: sop.steps.map((s: any) => ({ ...s })) })
  }
})
</script>

<style lang="scss" scoped>
.step-card { background: var(--bg-color); border-radius: 8px; padding: 16px; margin-bottom: 12px; }
.step-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-weight: 600; }
</style>
