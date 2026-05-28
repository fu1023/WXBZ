<template>
  <div class="page-container">
    <div class="page-header">
      <h2>方案详情</h2>
      <div>
        <el-button v-if="plan?.status === 'draft'" type="success" @click="handleSubmit">提交审批</el-button>
        <el-button v-if="plan?.status === 'pending'" type="success" @click="handleApprove">批准</el-button>
        <el-button v-if="plan?.status === 'pending'" type="danger" @click="handleReject">驳回</el-button>
        <el-button @click="$router.push('/plan/list')">返回</el-button>
      </div>
    </div>

    <div v-if="planStore.loading" v-loading="true" style="height:400px" />

    <template v-if="plan">
      <div class="card-wrapper" style="margin-bottom:16px">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="方案编号">{{ plan.planNumber }}</el-descriptions-item>
          <el-descriptions-item label="方案标题">{{ plan.title }}</el-descriptions-item>
          <el-descriptions-item label="方案类型">{{ plan.planType === 'preventive' ? '预防性维修' : plan.planType === 'corrective' ? '修复性维修' : plan.planType === 'condition-based' ? '状态维修' : '大修' }}</el-descriptions-item>
          <el-descriptions-item label="优先级"><StatusTag category="priority" :status="plan.priority" size="small" /></el-descriptions-item>
          <el-descriptions-item label="状态"><StatusTag category="plan" :status="plan.status" size="small" /></el-descriptions-item>
          <el-descriptions-item label="创建人">{{ plan.createdBy }}</el-descriptions-item>
          <el-descriptions-item label="计划日期">{{ plan.startDate }} 至 {{ plan.endDate }}</el-descriptions-item>
          <el-descriptions-item label="预估工时">{{ plan.estimatedDuration }}分钟</el-descriptions-item>
          <el-descriptions-item label="预估费用">¥{{ plan.estimatedCost }}</el-descriptions-item>
          <el-descriptions-item label="描述" :span="2">{{ plan.description }}</el-descriptions-item>
          <el-descriptions-item label="维修目标" :span="2">
            <el-tag v-for="(o, i) in plan.objectives" :key="i" style="margin:2px">{{ o }}</el-tag>
          </el-descriptions-item>
        </el-descriptions>
      </div>

      <div class="card-wrapper" style="margin-bottom:16px">
        <div class="section-title">维修步骤</div>
        <el-timeline>
          <el-timeline-item v-for="s in plan.steps" :key="s.stepNumber" :timestamp="`${s.duration}分钟`" placement="top">
            <el-card shadow="hover">
              <h4>步骤{{ s.stepNumber }}: {{ s.title }}</h4>
              <p style="color:var(--text-secondary);margin-top:4px">{{ s.description }}</p>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>

      <div class="card-wrapper" style="margin-bottom:16px">
        <div class="section-title">所需资源</div>
        <el-table :data="plan.requiredResources" size="small">
          <el-table-column label="资源类型" width="100">
            <template #default="{ row }">{{ row.resourceType === 'personnel' ? '人员' : row.resourceType === 'spare_part' ? '备件' : '工具' }}</template>
          </el-table-column>
          <el-table-column prop="resourceName" label="名称" />
          <el-table-column prop="quantity" label="数量" width="60" />
        </el-table>
      </div>

      <div v-if="plan.approval.history.length > 0" class="card-wrapper">
        <div class="section-title">审批记录</div>
        <el-timeline>
          <el-timeline-item v-for="r in plan.approval.history" :key="r.id"
            :timestamp="r.timestamp" :type="r.action === 'approved' ? 'success' : r.action === 'rejected' ? 'danger' : 'primary'">
            <p>{{ r.action === 'submitted' ? '提交审批' : r.action === 'approved' ? '批准' : r.action === 'rejected' ? '驳回' : '退回' }}</p>
            <p style="color:var(--text-secondary);font-size:12px">{{ r.reviewer }}: {{ r.comment }}</p>
          </el-timeline-item>
        </el-timeline>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlanStore } from '@/stores/planStore'
import type { MaintenancePlan } from '@/types'
import StatusTag from '@/views/components/StatusTag.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()
const planStore = usePlanStore()
const plan = ref<MaintenancePlan | null>(null)

async function handleSubmit() {
  if (!plan.value) return
  await planStore.submitForApproval(plan.value.id)
  ElMessage.success('已提交审批')
  plan.value = await planStore.fetchPlanById(plan.value.id)
}

async function handleApprove() {
  if (!plan.value) return
  const { value: comment } = await ElMessageBox.prompt('审批意见', '批准方案', { inputValue: '同意执行' })
  if (comment !== undefined) {
    await planStore.approvePlan(plan.value.id, '刘部长', comment)
    ElMessage.success('已批准')
    plan.value = await planStore.fetchPlanById(plan.value.id)
  }
}

async function handleReject() {
  if (!plan.value) return
  const { value: comment } = await ElMessageBox.prompt('驳回理由', '驳回方案')
  if (comment !== undefined) {
    await planStore.rejectPlan(plan.value.id, '刘部长', comment)
    ElMessage.success('已驳回')
    plan.value = await planStore.fetchPlanById(plan.value.id)
  }
}

onMounted(async () => {
  plan.value = await planStore.fetchPlanById(route.params.id as string)
})
</script>
