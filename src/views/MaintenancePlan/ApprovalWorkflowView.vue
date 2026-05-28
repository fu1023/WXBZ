<template>
  <div class="page-container">
    <div class="page-header">
      <h2>审批流程</h2>
    </div>

    <div class="card-wrapper">
      <el-table :data="pendingPlans" v-loading="planStore.loading" stripe @row-click="(row: any) => $router.push(`/plan/detail/${row.id}`)" style="cursor:pointer">
        <el-table-column prop="planNumber" label="方案编号" width="140" />
        <el-table-column prop="title" label="方案名称" min-width="200" />
        <el-table-column prop="createdBy" label="提交人" width="80" />
        <el-table-column label="优先级" width="80">
          <template #default="{ row }"><StatusTag category="priority" :status="row.priority" size="small" /></template>
        </el-table-column>
        <el-table-column prop="createdAt" label="提交时间" width="160" />
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button link type="success" size="small" @click.stop="approve(row)">批准</el-button>
            <el-button link type="danger" size="small" @click.stop="reject(row)">驳回</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div v-if="pendingPlans.length === 0" style="text-align:center;padding:40px;color:var(--text-secondary)">
        暂无待审批方案
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { usePlanStore } from '@/stores/planStore'
import { PlanStatus } from '@/types'
import StatusTag from '@/views/components/StatusTag.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const planStore = usePlanStore()

const pendingPlans = computed(() => planStore.plans.filter((p) => p.status === PlanStatus.PENDING))

async function approve(row: any) {
  const { value } = await ElMessageBox.prompt('审批意见', '批准方案', { inputValue: '同意执行' })
  if (value !== undefined) {
    await planStore.approvePlan(row.id, '刘部长', value)
    ElMessage.success('已批准')
  }
}

async function reject(row: any) {
  const { value } = await ElMessageBox.prompt('驳回理由', '驳回方案')
  if (value !== undefined) {
    await planStore.rejectPlan(row.id, '刘部长', value)
    ElMessage.success('已驳回')
  }
}

onMounted(() => planStore.fetchPlans())
</script>
