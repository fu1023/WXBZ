<template>
  <div class="page-container">
    <div class="page-header">
      <h2>{{ isEdit ? '编辑方案' : '新建方案' }}</h2>
    </div>

    <div class="card-wrapper">
      <el-steps :active="step" align-center style="margin-bottom:30px">
        <el-step title="基本信息" />
        <el-step title="维修步骤" />
        <el-step title="资源配置" />
        <el-step title="提交审批" />
      </el-steps>

      <el-form :model="form" label-width="110px" style="max-width:800px">
        <!-- Step 1: Basic Info -->
        <template v-if="step === 0">
          <el-form-item label="方案标题" required>
            <el-input v-model="form.title" placeholder="请输入方案标题" />
          </el-form-item>
          <el-form-item label="方案类型">
            <el-select v-model="form.planType" style="width:200px">
              <el-option label="预防性维修" value="preventive" />
              <el-option label="修复性维修" value="corrective" />
              <el-option label="状态维修" value="condition-based" />
              <el-option label="大修" value="overhaul" />
            </el-select>
          </el-form-item>
          <el-form-item label="优先级">
            <el-select v-model="form.priority" style="width:150px">
              <el-option label="低" value="low" />
              <el-option label="中" value="medium" />
              <el-option label="高" value="high" />
              <el-option label="紧急" value="critical" />
            </el-select>
          </el-form-item>
          <el-form-item label="计划日期">
            <el-date-picker v-model="dateRange" type="daterange" range-separator="至"
              start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" />
          </el-form-item>
          <el-form-item label="预估工时(分钟)">
            <el-input-number v-model="form.estimatedDuration" :min="0" :step="30" />
          </el-form-item>
          <el-form-item label="预估费用(元)">
            <el-input-number v-model="form.estimatedCost" :min="0" :step="100" />
          </el-form-item>
          <el-form-item label="方案描述">
            <el-input v-model="form.description" type="textarea" :rows="3" />
          </el-form-item>
          <el-form-item label="维修目标">
            <el-input v-model="objectiveInput" placeholder="输入目标后按回车添加" @keyup.enter="addObjective" />
            <div style="margin-top:8px">
              <el-tag v-for="(o, i) in form.objectives" :key="i" closable @close="form.objectives.splice(i, 1)" style="margin:2px">{{ o }}</el-tag>
            </div>
          </el-form-item>
        </template>

        <!-- Step 2: Steps -->
        <template v-if="step === 1">
          <div v-for="(s, i) in form.steps" :key="i" class="step-card">
            <div class="step-header">
              <span>步骤 {{ s.stepNumber || i + 1 }}</span>
              <el-button link type="danger" size="small" @click="form.steps.splice(i, 1)">删除</el-button>
            </div>
            <el-form-item label="步骤标题">
              <el-input v-model="s.title" />
            </el-form-item>
            <el-form-item label="步骤描述">
              <el-input v-model="s.description" type="textarea" :rows="2" />
            </el-form-item>
            <el-form-item label="所需工时(分钟)">
              <el-input-number v-model="s.duration" :min="0" size="small" />
            </el-form-item>
          </div>
          <el-button :icon="Plus" @click="addStep">添加步骤</el-button>
        </template>

        <!-- Step 3: Resources -->
        <template v-if="step === 2">
          <h4 style="margin-bottom:12px">人员分配</h4>
          <el-select v-model="selectedPersonnel" multiple filterable placeholder="选择维修人员" style="width:100%">
            <el-option v-for="p in resourceStore.personnel" :key="p.id" :label="`${p.name} (${p.specialty})`" :value="p.id" />
          </el-select>
          <h4 style="margin:16px 0 12px">备件需求</h4>
          <div v-for="(r, i) in form.requiredResources.filter((r: any) => r.resourceType === 'spare_part')" :key="i" style="display:flex;gap:8px;margin-bottom:8px">
            <el-select v-model="r.resourceId" filterable placeholder="选择备件" style="flex:1">
              <el-option v-for="sp in resourceStore.spareParts" :key="sp.id" :label="sp.name" :value="sp.id" />
            </el-select>
            <el-input-number v-model="r.quantity" :min="1" size="small" style="width:80px" />
            <el-button link type="danger" @click="form.requiredResources.splice(form.requiredResources.indexOf(r), 1)">删除</el-button>
          </div>
          <el-button size="small" @click="form.requiredResources.push({ resourceType: 'spare_part', resourceId: '', resourceName: '', quantity: 1 })">添加备件</el-button>
          <h4 style="margin:16px 0 12px">工具需求</h4>
          <el-select v-model="selectedTools" multiple filterable placeholder="选择工具" style="width:100%">
            <el-option v-for="t in resourceStore.tools" :key="t.id" :label="t.name" :value="t.id" />
          </el-select>
        </template>

        <!-- Step 4: Review -->
        <template v-if="step === 3">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="方案标题">{{ form.title }}</el-descriptions-item>
            <el-descriptions-item label="方案类型">{{ form.planType === 'preventive' ? '预防性维修' : form.planType === 'corrective' ? '修复性维修' : form.planType }}</el-descriptions-item>
            <el-descriptions-item label="计划日期">{{ dateRange?.[0] || '--' }} 至 {{ dateRange?.[1] || '--' }}</el-descriptions-item>
            <el-descriptions-item label="预估工时">{{ form.estimatedDuration }}分钟</el-descriptions-item>
            <el-descriptions-item label="维修步骤">{{ form.steps.length }}个步骤</el-descriptions-item>
            <el-descriptions-item label="预估费用">¥{{ form.estimatedCost }}</el-descriptions-item>
          </el-descriptions>
        </template>
      </el-form>

      <div style="margin-top:24px;display:flex;justify-content:center;gap:12px">
        <el-button v-if="step > 0" @click="step--">上一步</el-button>
        <el-button v-if="step < 3" type="primary" @click="step++">下一步</el-button>
        <el-button v-if="step === 3" type="success" @click="handleSaveDraft">保存草稿</el-button>
        <el-button v-if="step === 3" type="primary" @click="handleSubmit">提交审批</el-button>
        <el-button @click="$router.back()">取消</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlanStore } from '@/stores/planStore'
import { useResourceStore } from '@/stores/resourceStore'
import { MAIN_EQUIPMENT_ID, mainEquipment } from '@/api/mock-data'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const planStore = usePlanStore()
const resourceStore = useResourceStore()

const isEdit = computed(() => !!route.params.id)
const step = ref(0)
const dateRange = ref<[string, string] | null>(null)
const objectiveInput = ref('')
const selectedPersonnel = ref<string[]>([])
const selectedTools = ref<string[]>([])

const form = reactive({
  title: '',
  planType: 'preventive' as string,
  priority: 'medium' as string,
  estimatedDuration: 120,
  estimatedCost: 0,
  description: '',
  objectives: [] as string[],
  steps: [] as any[],
  requiredResources: [] as any[],
})

function addObjective() {
  if (objectiveInput.value.trim()) {
    form.objectives.push(objectiveInput.value.trim())
    objectiveInput.value = ''
  }
}

function addStep() {
  form.steps.push({
    stepNumber: form.steps.length + 1, title: '', description: '', duration: 30,
    requiredSkills: [], requiredTools: [], safetyNotes: [],
  })
}

async function handleSaveDraft() {
  const data = {
    ...form,
    equipmentId: MAIN_EQUIPMENT_ID,
    equipmentName: mainEquipment.name,
    startDate: dateRange.value?.[0] || '',
    endDate: dateRange.value?.[1] || '',
    requiredResources: [
      ...selectedPersonnel.value.map((id) => {
        const p = resourceStore.personnel.find((x) => x.id === id)
        return { resourceType: 'personnel', resourceId: id, resourceName: p?.name || '', quantity: 1 }
      }),
      ...form.requiredResources,
      ...selectedTools.value.map((id) => {
        const t = resourceStore.tools.find((x) => x.id === id)
        return { resourceType: 'tool', resourceId: id, resourceName: t?.name || '', quantity: 1 }
      }),
    ],
  }
  await planStore.createPlan(data)
  ElMessage.success('方案已保存为草稿')
  router.push('/plan/list')
}

async function handleSubmit() {
  const data = {
    ...form,
    equipmentId: MAIN_EQUIPMENT_ID,
    equipmentName: mainEquipment.name,
    startDate: dateRange.value?.[0] || '',
    endDate: dateRange.value?.[1] || '',
    requiredResources: [
      ...selectedPersonnel.value.map((id) => {
        const p = resourceStore.personnel.find((x) => x.id === id)
        return { resourceType: 'personnel', resourceId: id, resourceName: p?.name || '', quantity: 1 }
      }),
      ...form.requiredResources,
      ...selectedTools.value.map((id) => {
        const t = resourceStore.tools.find((x) => x.id === id)
        return { resourceType: 'tool', resourceId: id, resourceName: t?.name || '', quantity: 1 }
      }),
    ],
    createdBy: '当前用户',
  }
  const plan = await planStore.createPlan(data)
  if (plan) {
    await planStore.submitForApproval(plan.id)
    ElMessage.success('方案已提交审批')
    router.push('/plan/list')
  }
}

onMounted(async () => {
  await Promise.all([resourceStore.fetchPersonnel(), resourceStore.fetchTools(), resourceStore.fetchSpareParts()])
  if (isEdit.value) {
    const plan = await planStore.fetchPlanById(route.params.id as string)
    if (plan) {
      Object.assign(form, {
        title: plan.title, planType: plan.planType, priority: plan.priority,
        estimatedDuration: plan.estimatedDuration, estimatedCost: plan.estimatedCost,
        description: plan.description, objectives: [...plan.objectives],
        steps: plan.steps.map((s) => ({ ...s })),
        requiredResources: plan.requiredResources.filter((r: any) => r.resourceType === 'spare_part'),
      })
      dateRange.value = [plan.startDate, plan.endDate]
      selectedPersonnel.value = plan.requiredResources.filter((r: any) => r.resourceType === 'personnel').map((r: any) => r.resourceId)
      selectedTools.value = plan.requiredResources.filter((r: any) => r.resourceType === 'tool').map((r: any) => r.resourceId)
    }
  }
})
</script>

<style lang="scss" scoped>
.step-card {
  background: var(--bg-color); border-radius: 8px; padding: 16px; margin-bottom: 12px;
}
.step-header {
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;
  font-weight: 600; font-size: 14px;
}
</style>
