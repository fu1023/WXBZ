<template>
  <div class="page-container">
    <div class="page-header">
      <h2>故障记录</h2>
      <el-button type="primary" :icon="Plus" @click="openDialog()">新增故障记录</el-button>
    </div>

    <el-table :data="equipmentStore.faultRecords" v-loading="equipmentStore.loading" stripe>
      <el-table-column prop="faultCode" label="故障编号" width="100" />
      <el-table-column prop="faultType" label="故障类型" width="140" />
      <el-table-column prop="description" label="故障描述" min-width="180" />
      <el-table-column label="严重程度" width="90">
        <template #default="{ row }">
          <el-tag :type="row.severity === 'critical' ? 'danger' : row.severity === 'major' ? 'warning' : ''" size="small">
            {{ row.severity === 'critical' ? '严重' : row.severity === 'major' ? '重要' : '一般' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="detectedAt" label="发现时间" width="160" />
      <el-table-column prop="resolvedAt" label="解决时间" width="160">
        <template #default="{ row }">
          {{ row.resolvedAt || '未解决' }}
        </template>
      </el-table-column>
      <el-table-column prop="rootCause" label="根本原因" min-width="140" />
      <el-table-column prop="responsiblePerson" label="负责人" width="90" />
      <el-table-column prop="downtime" label="停机(h)" width="80" />
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" size="small" @click="openDialog(row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- Fault Dialog -->
    <el-dialog v-model="dialogVisible" :title="isEditing ? '编辑故障记录' : '新增故障记录'" width="640px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="故障类型">
          <el-input v-model="form.faultType" />
        </el-form-item>
        <el-form-item label="故障描述">
          <el-input v-model="form.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="严重程度">
          <el-select v-model="form.severity">
            <el-option label="一般" value="minor" />
            <el-option label="重要" value="major" />
            <el-option label="严重" value="critical" />
          </el-select>
        </el-form-item>
        <el-form-item label="发现时间">
          <el-date-picker v-model="form.detectedAt" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" />
        </el-form-item>
        <el-form-item label="解决时间">
          <el-date-picker v-model="form.resolvedAt" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" />
        </el-form-item>
        <el-form-item label="根本原因">
          <el-input v-model="form.rootCause" />
        </el-form-item>
        <el-form-item label="解决方案">
          <el-input v-model="form.resolution" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="负责人">
          <el-input v-model="form.responsiblePerson" />
        </el-form-item>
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
import { useEquipmentStore } from '@/stores/equipmentStore'
import { generateId, generateFaultCode } from '@/utils/helpers'
import { Plus } from '@element-plus/icons-vue'
import { MAIN_EQUIPMENT_ID, mainEquipment } from '@/api/mock-data'

const equipmentStore = useEquipmentStore()
const dialogVisible = ref(false)
const isEditing = ref(false)
const editingId = ref('')

const emptyForm = () => ({
  faultType: '', description: '', severity: 'minor' as const,
  detectedAt: '', resolvedAt: '', rootCause: '', resolution: '', responsiblePerson: '',
})
const form = reactive(emptyForm())

function openDialog(row?: any) {
  if (row) {
    isEditing.value = true
    editingId.value = row.id
    Object.assign(form, {
      faultType: row.faultType, description: row.description, severity: row.severity,
      detectedAt: row.detectedAt, resolvedAt: row.resolvedAt || '',
      rootCause: row.rootCause, resolution: row.resolution, responsiblePerson: row.responsiblePerson,
    })
  } else {
    isEditing.value = false
    editingId.value = ''
    Object.assign(form, emptyForm())
  }
  dialogVisible.value = true
}

async function handleSave() {
  if (isEditing.value) {
    await equipmentStore.updateFaultRecord(editingId.value, {
      ...form,
      downtime: form.resolvedAt && form.detectedAt
        ? Math.round((new Date(form.resolvedAt).getTime() - new Date(form.detectedAt).getTime()) / 3600000)
        : 0,
    })
  } else {
    await equipmentStore.addFaultRecord({
      id: generateId(),
      equipmentId: MAIN_EQUIPMENT_ID,
      equipmentName: mainEquipment.name,
      faultCode: generateFaultCode(),
      ...form,
      downtime: 0,
    })
  }
  dialogVisible.value = false
  await equipmentStore.fetchFaultRecords()
}

onMounted(() => equipmentStore.fetchFaultRecords())
</script>
