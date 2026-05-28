<template>
  <div class="page-container">
    <div class="page-header">
      <h2>人员管理</h2>
      <el-button type="primary" :icon="Plus" @click="openDialog()">新增人员</el-button>
    </div>

    <div class="card-wrapper">
      <el-table :data="resourceStore.personnel" v-loading="resourceStore.loading" stripe>
        <el-table-column prop="name" label="姓名" width="80" />
        <el-table-column prop="rank" label="职级" width="110" />
        <el-table-column prop="specialty" label="专业" width="100" />
        <el-table-column label="技能" min-width="180">
          <template #default="{ row }">
            <el-tag v-for="s in row.skills" :key="s.name" size="small" style="margin:1px">
              {{ s.name }}({{ s.level === 'expert' ? '专家' : s.level === 'advanced' ? '高级' : s.level === 'intermediate' ? '中级' : '初级' }})
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80">
          <template #default="{ row }">
            <StatusTag category="personnel" :status="row.status" size="small" />
          </template>
        </el-table-column>
        <el-table-column prop="phone" label="电话" width="120" />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="openDialog(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEditing ? '编辑人员' : '新增人员'" width="560px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="姓名"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="职级"><el-input v-model="form.rank" /></el-form-item>
        <el-form-item label="岗位"><el-input v-model="form.role" /></el-form-item>
        <el-form-item label="专业"><el-input v-model="form.specialty" /></el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status">
            <el-option label="在岗" value="available" /><el-option label="已分配" value="assigned" />
            <el-option label="休假" value="leave" /><el-option label="不可用" value="unavailable" />
          </el-select>
        </el-form-item>
        <el-form-item label="电话"><el-input v-model="form.phone" /></el-form-item>
        <el-form-item label="邮箱"><el-input v-model="form.email" /></el-form-item>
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

const resourceStore = useResourceStore()
const dialogVisible = ref(false)
const isEditing = ref(false)
const editingId = ref('')

const emptyForm = () => ({
  name: '', rank: '', role: '', specialty: '',
  phone: '', email: '', status: 'available' as const,
})
const form = reactive(emptyForm())

function openDialog(row?: any) {
  if (row) {
    isEditing.value = true; editingId.value = row.id
    Object.assign(form, { name: row.name, rank: row.rank, role: row.role, specialty: row.specialty, phone: row.phone, email: row.email, status: row.status })
  } else {
    isEditing.value = false; editingId.value = ''
    Object.assign(form, emptyForm())
  }
  dialogVisible.value = true
}

async function handleSave() {
  if (isEditing.value) {
    await resourceStore.updatePersonnel(editingId.value, { ...form })
  } else {
    await resourceStore.createPersonnel({ ...form, unit: '维修保障分队', skills: [], certifications: [], experience: 0 })
  }
  dialogVisible.value = false
}

async function handleDelete(row: any) {
  await resourceStore.deletePersonnel(row.id)
}

onMounted(() => resourceStore.fetchPersonnel())
</script>
