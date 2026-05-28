<template>
  <div class="page-container">
    <div class="page-header">
      <h2>维修计划</h2>
      <el-button type="primary" :icon="Plus" @click="$router.push('/scheduling/create')">新建计划</el-button>
    </div>

    <div class="card-wrapper">
      <el-table :data="schedulingStore.schedules" v-loading="schedulingStore.loading" stripe>
        <el-table-column prop="scheduleNumber" label="计划编号" width="140" />
        <el-table-column prop="title" label="计划名称" min-width="180" />
        <el-table-column label="类型" width="100">
          <template #default="{ row }">{{ row.type === 'preventive' ? '预防性' : row.type === 'corrective' ? '修复性' : row.type === 'inspection' ? '检查' : '大修' }}</template>
        </el-table-column>
        <el-table-column label="优先级" width="80">
          <template #default="{ row }"><StatusTag category="priority" :status="row.priority" size="small" /></template>
        </el-table-column>
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag size="small" :type="row.status === 'completed' ? 'success' : row.status === 'in_progress' ? 'warning' : 'info'">
              {{ row.status === 'planned' ? '计划中' : row.status === 'in_progress' ? '进行中' : row.status === 'completed' ? '已完成' : '已取消' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="scheduledStart" label="计划开始" width="110" />
        <el-table-column prop="scheduledEnd" label="计划结束" width="110" />
        <el-table-column prop="location" label="地点" width="90" />
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="viewTasks(row)">查看任务</el-button>
            <el-button link size="small" @click="$router.push(`/scheduling/edit/${row.id}`)">编辑</el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSchedulingStore } from '@/stores/schedulingStore'
import { Plus } from '@element-plus/icons-vue'
import StatusTag from '@/views/components/StatusTag.vue'

const router = useRouter()
const schedulingStore = useSchedulingStore()

function viewTasks(row: any) {
  schedulingStore.fetchTasks(row.id)
  router.push('/scheduling/tasks')
}

async function handleDelete(row: any) {
  await schedulingStore.deleteSchedule(row.id)
}

onMounted(() => schedulingStore.fetchSchedules())
</script>
