<template>
  <div class="page-container">
    <div class="page-header">
      <h2>备件管理</h2>
      <el-button type="primary" :icon="Plus" @click="openDialog()">新增备件</el-button>
    </div>

    <div class="card-wrapper">
      <el-table :data="resourceStore.spareParts" v-loading="resourceStore.loading" stripe>
        <el-table-column prop="name" label="名称" min-width="140" />
        <el-table-column prop="model" label="型号" width="130" />
        <el-table-column prop="category" label="类别" width="100" />
        <el-table-column label="库存" width="120">
          <template #default="{ row }">
            <span :style="{ color: row.status === 'out_of_stock' ? '#C0392B' : row.status === 'low' ? '#E67E22' : '#2E7D32', fontWeight: 600 }">
              {{ row.quantity }}
            </span>
            <span style="color:var(--text-secondary);font-size:12px"> / 最低{{ row.minStock }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === 'in_stock' ? 'success' : row.status === 'low' ? 'warning' : 'danger'" size="small">
              {{ row.status === 'in_stock' ? '充足' : row.status === 'low' ? '偏低' : '缺货' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="location" label="存放位置" width="100" />
        <el-table-column label="单价" width="100">
          <template #default="{ row }">¥{{ row.unitPrice.toLocaleString() }}</template>
        </el-table-column>
        <el-table-column prop="lastRestockedAt" label="最近入库" width="110" />
        <el-table-column label="操作" width="140" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="adjustStock(row)">调库</el-button>
            <el-button link size="small" @click="openDialog(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEditing ? '编辑备件' : '新增备件'" width="520px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="型号"><el-input v-model="form.model" /></el-form-item>
        <el-form-item label="类别"><el-input v-model="form.category" /></el-form-item>
        <el-form-item label="单位"><el-input v-model="form.unit" /></el-form-item>
        <el-form-item label="当前数量"><el-input-number v-model="form.quantity" :min="0" /></el-form-item>
        <el-form-item label="最低库存"><el-input-number v-model="form.minStock" :min="0" /></el-form-item>
        <el-form-item label="存放位置"><el-input v-model="form.location" /></el-form-item>
        <el-form-item label="供应商"><el-input v-model="form.supplier" /></el-form-item>
        <el-form-item label="单价"><el-input-number v-model="form.unitPrice" :min="0" :step="100" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="stockVisible" title="库存调整" width="400px">
      <el-form-item label="调整数量(正=入库,负=出库)">
        <el-input-number v-model="stockDelta" :min="-1000" />
      </el-form-item>
      <template #footer>
        <el-button @click="stockVisible = false">取消</el-button>
        <el-button type="primary" @click="handleStockAdjust">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useResourceStore } from '@/stores/resourceStore'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const resourceStore = useResourceStore()
const dialogVisible = ref(false); const isEditing = ref(false); const editingId = ref('')
const stockVisible = ref(false); const stockPartId = ref(''); const stockDelta = ref(0)

const emptyForm = () => ({
  name: '', model: '', category: '', unit: '个', quantity: 0, minStock: 0, maxStock: 100,
  location: '', supplier: '', unitPrice: 0,
})
const form = reactive(emptyForm())

function openDialog(row?: any) {
  if (row) {
    isEditing.value = true; editingId.value = row.id
    Object.assign(form, { name: row.name, model: row.model, category: row.category, unit: row.unit, quantity: row.quantity, minStock: row.minStock, location: row.location, supplier: row.supplier, unitPrice: row.unitPrice })
  } else {
    isEditing.value = false; editingId.value = ''
    Object.assign(form, emptyForm())
  }
  dialogVisible.value = true
}

async function handleSave() {
  const status = form.quantity === 0 ? 'out_of_stock' as const : form.quantity <= form.minStock ? 'low' as const : 'in_stock' as const
  if (isEditing.value) {
    await resourceStore.updateSparePart(editingId.value, { ...form, status })
  } else {
    await resourceStore.createSparePart({ ...form, status, lastRestockedAt: '' })
  }
  dialogVisible.value = false
}

function adjustStock(row: any) {
  stockPartId.value = row.id; stockDelta.value = 0; stockVisible.value = true
}

async function handleStockAdjust() {
  const part = resourceStore.spareParts.find((p) => p.id === stockPartId.value)
  if (!part) return
  const newQty = Math.max(0, part.quantity + stockDelta.value)
  const status = newQty === 0 ? 'out_of_stock' as const : newQty <= part.minStock ? 'low' as const : 'in_stock' as const
  await resourceStore.updateSparePart(stockPartId.value, { quantity: newQty, status, lastRestockedAt: stockDelta.value > 0 ? new Date().toISOString().slice(0, 10) : part.lastRestockedAt })
  ElMessage.success('库存已调整')
  stockVisible.value = false
}

async function handleDelete(row: any) {
  await resourceStore.deleteSparePart(row.id)
}

onMounted(() => resourceStore.fetchSpareParts())
</script>
