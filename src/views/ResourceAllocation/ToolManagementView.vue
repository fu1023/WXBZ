<template>
  <div class="page-container">
    <div class="page-header">
      <h2>工具管理</h2>
      <el-button type="primary" :icon="Plus" @click="openDialog()">新增工具</el-button>
    </div>

    <div class="card-wrapper">
      <el-table :data="resourceStore.tools" v-loading="resourceStore.loading" stripe>
        <el-table-column prop="name" label="名称" min-width="150" />
        <el-table-column prop="model" label="型号" width="130" />
        <el-table-column prop="type" label="类型" width="80" />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <StatusTag category="tool" :status="row.status" size="small" />
          </template>
        </el-table-column>
        <el-table-column prop="location" label="位置" width="110" />
        <el-table-column prop="calibrationDate" label="校准日期" width="110" />
        <el-table-column label="下次校准" width="110">
          <template #default="{ row }">
            <span :style="{ color: row.nextCalibrationDate && new Date(row.nextCalibrationDate) < new Date() ? '#C0392B' : '' }">
              {{ row.nextCalibrationDate || '--' }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="lastUsedDate" label="最近使用" width="110" />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="openDialog(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEditing ? '编辑工具' : '新增工具'" width="520px">
      <el-form :model="form" label-width="90px">
        <el-form-item label="名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="型号"><el-input v-model="form.model" /></el-form-item>
        <el-form-item label="类型"><el-input v-model="form.type" /></el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status">
            <el-option label="可用" value="available" /><el-option label="使用中" value="in_use" />
            <el-option label="保养中" value="maintenance" /><el-option label="已报废" value="retired" />
          </el-select>
        </el-form-item>
        <el-form-item label="位置"><el-input v-model="form.location" /></el-form-item>
        <el-form-item label="校准日期"><el-date-picker v-model="form.calibrationDate" type="date" value-format="YYYY-MM-DD" /></el-form-item>
        <el-form-item label="校准周期(月)"><el-input-number v-model="form.calibrationCycle" :min="0" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useResourceStore } from '@/stores/resourceStore'
import { Plus } from '@element-plus/icons-vue'
import StatusTag from '@/views/components/StatusTag.vue'
import dayjs from 'dayjs'

const resourceStore = useResourceStore()
const dialogVisible = ref(false); const isEditing = ref(false); const editingId = ref('')

const emptyForm = () => ({
  name: '', model: '', type: '', status: 'available' as const,
  location: '', calibrationDate: '', calibrationCycle: 12,
})
const form = reactive(emptyForm())

function openDialog(row?: any) {
  if (row) {
    isEditing.value = true; editingId.value = row.id
    Object.assign(form, { name: row.name, model: row.model, type: row.type, status: row.status, location: row.location, calibrationDate: row.calibrationDate, calibrationCycle: row.calibrationCycle })
  } else {
    isEditing.value = false; editingId.value = ''
    Object.assign(form, emptyForm())
  }
  dialogVisible.value = true
}

async function handleSave() {
  const nextCal = form.calibrationDate && form.calibrationCycle
    ? dayjs(form.calibrationDate).add(form.calibrationCycle, 'month').format('YYYY-MM-DD') : ''
  if (isEditing.value) {
    await resourceStore.updateTool(editingId.value, { ...form, nextCalibrationDate: nextCal })
  } else {
    await resourceStore.createTool({ ...form, nextCalibrationDate: nextCal, lastUsedDate: '' })
  }
  dialogVisible.value = false
}

async function handleDelete(row: any) {
  await resourceStore.deleteTool(row.id)
}

onMounted(() => resourceStore.fetchTools())
</script>
