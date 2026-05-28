<template>
  <div class="page-container">
    <div class="page-header">
      <h2>{{ isEdit ? '编辑计划' : '新建计划' }}</h2>
    </div>

    <div class="card-wrapper" style="max-width:700px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="计划标题"><el-input v-model="form.title" /></el-form-item>
        <el-form-item label="类型">
          <el-select v-model="form.type">
            <el-option label="预防性维修" value="preventive" /><el-option label="修复性维修" value="corrective" />
            <el-option label="检查" value="inspection" /><el-option label="大修" value="overhaul" />
          </el-select>
        </el-form-item>
        <el-form-item label="优先级">
          <el-select v-model="form.priority">
            <el-option label="低" value="low" /><el-option label="中" value="medium" />
            <el-option label="高" value="high" /><el-option label="紧急" value="critical" />
          </el-select>
        </el-form-item>
        <el-form-item label="计划时间">
          <el-date-picker v-model="dateRange" type="daterange" range-separator="至" start-placeholder="开始" end-placeholder="结束" value-format="YYYY-MM-DD" />
        </el-form-item>
        <el-form-item label="地点"><el-input v-model="form.location" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" :rows="3" /></el-form-item>
        <el-form-item label="人员分配">
          <el-select v-model="form.assignedPersonnel" multiple filterable placeholder="选择人员">
            <el-option v-for="p in resourceStore.personnel" :key="p.id" :label="`${p.name} (${p.specialty})`" :value="p.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="工具分配">
          <el-select v-model="form.assignedTools" multiple filterable placeholder="选择工具">
            <el-option v-for="t in resourceStore.tools" :key="t.id" :label="t.name" :value="t.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="预估工时(分钟)"><el-input-number v-model="form.estimatedDuration" :min="0" /></el-form-item>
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
import { useSchedulingStore } from '@/stores/schedulingStore'
import { useResourceStore } from '@/stores/resourceStore'
import { MAIN_EQUIPMENT_ID, mainEquipment } from '@/api/mock-data'
import { ElMessage } from 'element-plus'

const route = useRoute(); const router = useRouter()
const schedulingStore = useSchedulingStore()
const resourceStore = useResourceStore()
const isEdit = computed(() => !!route.params.id)
const dateRange = ref<[string, string] | null>(null)

const form = reactive({
  title: '', type: 'preventive' as string, priority: 'medium' as string,
  location: '', description: '', estimatedDuration: 120,
  assignedPersonnel: [] as string[], assignedTools: [] as string[],
})

async function handleSave() {
  const names = form.assignedPersonnel.map((id) => resourceStore.personnel.find((p) => p.id === id)?.name || '')
  const toolNames = form.assignedTools.map((id) => resourceStore.tools.find((t) => t.id === id)?.name || '')
  const data = {
    ...form, equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    scheduledStart: dateRange.value?.[0] || '', scheduledEnd: dateRange.value?.[1] || '',
    assignedPersonnelNames: names, assignedToolNames: toolNames,
  }
  if (isEdit.value) {
    await schedulingStore.updateSchedule(route.params.id as string, data)
  } else {
    await schedulingStore.createSchedule(data)
  }
  ElMessage.success('保存成功')
  router.push('/scheduling/list')
}

onMounted(async () => {
  await Promise.all([resourceStore.fetchPersonnel(), resourceStore.fetchTools()])
  if (isEdit.value) {
    const s = await schedulingStore.fetchScheduleById(route.params.id as string)
    if (s) {
      Object.assign(form, { title: s.title, type: s.type, priority: s.priority, location: s.location, description: s.description, estimatedDuration: s.estimatedDuration, assignedPersonnel: [...s.assignedPersonnel], assignedTools: [...s.assignedTools] })
      dateRange.value = [s.scheduledStart, s.scheduledEnd]
    }
  }
})
</script>
