<template>
  <div class="page-container">
    <div class="page-header">
      <h2>SOP库</h2>
      <el-button type="primary" :icon="Plus" @click="$router.push('/procedure/sop/create')">新建SOP</el-button>
    </div>

    <div class="card-wrapper">
      <el-table :data="procedureStore.sops" v-loading="procedureStore.loading" stripe
        @row-click="(row: any) => $router.push(`/procedure/sop/${row.id}`)" style="cursor:pointer">
        <el-table-column prop="code" label="编号" width="90" />
        <el-table-column prop="title" label="标题" min-width="200" />
        <el-table-column prop="category" label="类别" width="100" />
        <el-table-column prop="version" label="版本" width="70" />
        <el-table-column label="难度" width="80">
          <template #default="{ row }">
            <el-tag size="small" :type="row.difficulty === 'advanced' ? 'danger' : row.difficulty === 'intermediate' ? 'warning' : 'success'">
              {{ row.difficulty === 'beginner' ? '初级' : row.difficulty === 'intermediate' ? '中级' : '高级' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="步骤数" width="70">
          <template #default="{ row }">{{ row.steps.length }}步</template>
        </el-table-column>
        <el-table-column prop="estimatedDuration" label="预计耗时" width="80">
          <template #default="{ row }">{{ row.estimatedDuration }}分钟</template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click.stop="$router.push(`/procedure/guide/${row.id}`)">操作指引</el-button>
            <el-button link size="small" @click.stop="$router.push(`/procedure/sop/${row.id}`)">详情</el-button>
            <el-button link size="small" @click.stop="$router.push(`/procedure/sop/${row.id}/edit`)">编辑</el-button>
            <el-button link type="danger" size="small" @click.stop="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useProcedureStore } from '@/stores/procedureStore'
import { Plus } from '@element-plus/icons-vue'

const procedureStore = useProcedureStore()

async function handleDelete(row: any) {
  await procedureStore.deleteSOP(row.id)
}

onMounted(() => procedureStore.fetchSOPs())
</script>
