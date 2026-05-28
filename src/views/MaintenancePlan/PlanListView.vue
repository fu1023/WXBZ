<template>
  <div class="page-container">
    <div class="page-header">
      <h2>维修方案</h2>
      <el-button type="primary" :icon="Plus" @click="$router.push('/plan/create')">新建方案</el-button>
    </div>

    <div class="card-wrapper" style="margin-bottom:16px">
      <el-form :inline="true" :model="filters">
        <el-form-item label="关键词">
          <el-input v-model="filters.keyword" placeholder="方案名称/编号" clearable style="width:200px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filters.status" clearable style="width:120px">
            <el-option v-for="(v, k) in PlanStatusMap" :key="k" :label="v" :value="k" />
          </el-select>
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="filters.planType" clearable style="width:140px">
            <el-option label="预防性维修" value="preventive" />
            <el-option label="修复性维修" value="corrective" />
            <el-option label="状态维修" value="condition-based" />
            <el-option label="大修" value="overhaul" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="fetchData">搜索</el-button>
          <el-button @click="resetFilters">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="card-wrapper">
      <el-table :data="filteredPlans" v-loading="planStore.loading" stripe @row-click="(row: any) => $router.push(`/plan/detail/${row.id}`)" style="cursor:pointer">
        <el-table-column prop="planNumber" label="方案编号" width="140" />
        <el-table-column prop="title" label="方案名称" min-width="180" />
        <el-table-column label="类型" width="110">
          <template #default="{ row }">
            {{ row.planType === 'preventive' ? '预防性' : row.planType === 'corrective' ? '修复性' : row.planType === 'condition-based' ? '状态' : '大修' }}
          </template>
        </el-table-column>
        <el-table-column label="优先级" width="80">
          <template #default="{ row }">
            <StatusTag category="priority" :status="row.priority" size="small" />
          </template>
        </el-table-column>
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <StatusTag category="plan" :status="row.status" size="small" />
          </template>
        </el-table-column>
        <el-table-column prop="createdBy" label="创建人" width="80" />
        <el-table-column prop="startDate" label="计划日期" width="110" />
        <el-table-column label="预估工时" width="90">
          <template #default="{ row }">{{ row.estimatedDuration }}分钟</template>
        </el-table-column>
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click.stop="$router.push(`/plan/detail/${row.id}`)">详情</el-button>
            <el-button link size="small" @click.stop="$router.push(`/plan/edit/${row.id}`)">编辑</el-button>
            <el-button link type="danger" size="small" @click.stop="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, reactive } from 'vue'
import { usePlanStore } from '@/stores/planStore'
import { PlanStatusMap } from '@/types'
import StatusTag from '@/views/components/StatusTag.vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessageBox } from 'element-plus'

const planStore = usePlanStore()
const filters = reactive<Record<string, string>>({})

const filteredPlans = computed(() => {
  let list = planStore.plans
  if (filters.keyword) {
    const kw = filters.keyword.toLowerCase()
    list = list.filter((p) => p.title.includes(kw) || p.planNumber.includes(kw))
  }
  if (filters.status) list = list.filter((p) => p.status === filters.status)
  if (filters.planType) list = list.filter((p) => p.planType === filters.planType)
  return list
})

async function fetchData() {
  await planStore.fetchPlans()
}

function resetFilters() {
  Object.keys(filters).forEach((k) => delete filters[k])
  fetchData()
}

async function handleDelete(row: any) {
  await ElMessageBox.confirm(`确定删除方案"${row.title}"吗？`, '确认删除', { type: 'warning' })
  await planStore.deletePlan(row.id)
}

onMounted(fetchData)
</script>
