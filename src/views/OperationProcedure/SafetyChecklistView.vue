<template>
  <div class="page-container">
    <div class="page-header"><h2>安全检查</h2></div>

    <div v-if="procedureStore.loading" v-loading="true" style="height:200px" />

    <template v-else>
      <div class="card-wrapper" v-for="cl in procedureStore.safetyChecklists" :key="cl.id" style="margin-bottom:16px">
        <h3 style="margin-bottom:12px">{{ cl.title }}</h3>
        <el-table :data="cl.items" size="small">
          <el-table-column prop="order" label="序号" width="60" />
          <el-table-column prop="content" label="检查内容" />
          <el-table-column prop="category" label="类别" width="100" />
          <el-table-column label="是否必须" width="80">
            <template #default="{ row }">
              <el-tag :type="row.isRequired ? 'danger' : 'info'" size="small">{{ row.isRequired ? '必须' : '建议' }}</el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useProcedureStore } from '@/stores/procedureStore'

const procedureStore = useProcedureStore()
onMounted(() => procedureStore.fetchSafetyChecklists())
</script>
