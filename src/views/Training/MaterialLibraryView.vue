<template>
  <div class="page-container">
    <div class="page-header">
      <h2>资料库</h2>
      <el-button type="primary" :icon="Plus" @click="dialogVisible = true">上传资料</el-button>
    </div>

    <div class="card-wrapper">
      <el-table :data="trainingStore.materials" v-loading="trainingStore.loading" stripe>
        <el-table-column prop="title" label="名称" min-width="200" />
        <el-table-column label="类型" width="90">
          <template #default="{ row }">
            <el-tag size="small">{{ row.type === 'document' ? '文档' : row.type === 'video' ? '视频' : row.type === 'presentation' ? '演示' : row.type === 'manual' ? '手册' : '参考资料' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="format" label="格式" width="70" />
        <el-table-column label="大小" width="90">
          <template #default="{ row }">{{ formatFileSize(row.fileSize) }}</template>
        </el-table-column>
        <el-table-column prop="uploadDate" label="上传日期" width="110" />
        <el-table-column prop="downloadCount" label="下载次数" width="90" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small">下载</el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" title="上传资料" width="480px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="名称"><el-input v-model="form.title" /></el-form-item>
        <el-form-item label="类型">
          <el-select v-model="form.type">
            <el-option label="文档" value="document" /><el-option label="视频" value="video" />
            <el-option label="演示" value="presentation" /><el-option label="手册" value="manual" />
            <el-option label="参考资料" value="reference" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" :rows="2" /></el-form-item>
        <el-form-item label="格式"><el-input v-model="form.format" placeholder="如 pdf, mp4, pptx" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import { useTrainingStore } from '@/stores/trainingStore'
import { formatFileSize } from '@/utils/format'
import { Plus } from '@element-plus/icons-vue'

const trainingStore = useTrainingStore()
const dialogVisible = ref(false)

const form = reactive({
  title: '', type: 'document' as string, description: '', format: 'pdf',
})

async function handleSave() {
  await trainingStore.createMaterial({ ...form, fileSize: Math.floor(Math.random() * 10_000_000), tags: [], courseId: '' })
  dialogVisible.value = false
}

async function handleDelete(row: any) {
  await trainingStore.deleteMaterial(row.id)
}

onMounted(() => trainingStore.fetchMaterials())
</script>
