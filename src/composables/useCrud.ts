import { ref, type Ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

interface CrudApi<T extends { id: string }> {
  fetchList: (params?: any) => Promise<T[]>
  fetchById?: (id: string) => Promise<T | null>
  create: (data: Partial<T>) => Promise<T>
  update: (id: string, data: Partial<T>) => Promise<T>
  remove: (id: string) => Promise<void>
}

export function useCrud<T extends { id: string }>(api: CrudApi<T>) {
  const list: Ref<T[]> = ref([])
  const currentItem: Ref<T | null> = ref(null)
  const loading = ref(false)
  const dialogVisible = ref(false)
  const isEditing = ref(false)

  async function fetchList(params?: any) {
    loading.value = true
    try {
      list.value = await api.fetchList(params)
    } catch {
      ElMessage.error('数据加载失败')
    } finally {
      loading.value = false
    }
  }

  async function fetchById(id: string) {
    if (!api.fetchById) return
    loading.value = true
    try {
      currentItem.value = await api.fetchById(id)
    } finally {
      loading.value = false
    }
  }

  function openCreateDialog() {
    currentItem.value = null
    isEditing.value = false
    dialogVisible.value = true
  }

  function openEditDialog(item: T) {
    currentItem.value = { ...item }
    isEditing.value = true
    dialogVisible.value = true
  }

  async function handleCreate(data: Partial<T>): Promise<T | null> {
    loading.value = true
    try {
      const result = await api.create(data)
      ElMessage.success('创建成功')
      dialogVisible.value = false
      await fetchList()
      return result
    } catch {
      ElMessage.error('创建失败')
      return null
    } finally {
      loading.value = false
    }
  }

  async function handleUpdate(id: string, data: Partial<T>): Promise<T | null> {
    loading.value = true
    try {
      const result = await api.update(id, data)
      ElMessage.success('更新成功')
      dialogVisible.value = false
      await fetchList()
      return result
    } catch {
      ElMessage.error('更新失败')
      return null
    } finally {
      loading.value = false
    }
  }

  async function handleDelete(id: string, name?: string) {
    try {
      await ElMessageBox.confirm(
        `确定要删除"${name || '该项'}"吗？此操作不可恢复。`,
        '确认删除',
        { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' }
      )
      loading.value = true
      await api.remove(id)
      ElMessage.success('删除成功')
      await fetchList()
    } catch {
      // cancelled or error
    } finally {
      loading.value = false
    }
  }

  return {
    list,
    currentItem,
    loading,
    dialogVisible,
    isEditing,
    fetchList,
    fetchById,
    openCreateDialog,
    openEditDialog,
    handleCreate,
    handleUpdate,
    handleDelete,
  }
}
