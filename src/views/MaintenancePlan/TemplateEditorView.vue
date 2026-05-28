<template>
  <div class="page-container">
    <div class="page-header">
      <h2>编辑模板</h2>
    </div>
    <div class="card-wrapper" style="max-width:700px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="模板名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="方案类型">
          <el-select v-model="form.planType">
            <el-option label="预防性维修" value="preventive" />
            <el-option label="修复性维修" value="corrective" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存</el-button>
          <el-button @click="$router.back()">取消</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlanStore } from '@/stores/planStore'

const route = useRoute()
const router = useRouter()
const planStore = usePlanStore()
const form = reactive({ name: '', description: '', planType: 'preventive' as string })

async function handleSave() {
  if (route.params.id) {
    // update existing
  } else {
    await planStore.createTemplate({ ...form, steps: [], requiredResources: [], estimatedDuration: 0 })
  }
  router.push('/plan/templates')
}

onMounted(async () => {
  if (route.params.id) {
    await planStore.fetchTemplates()
    const tpl = planStore.templates.find((t) => t.id === route.params.id)
    if (tpl) Object.assign(form, { name: tpl.name, description: tpl.description, planType: tpl.planType })
  }
})
</script>
