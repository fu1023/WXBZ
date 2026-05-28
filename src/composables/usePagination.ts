import { reactive, computed } from 'vue'

export function usePagination(pageSize = 10) {
  const pagination = reactive({
    page: 1,
    pageSize,
    total: 0,
  })

  const totalPages = computed(() => Math.ceil(pagination.total / pagination.pageSize))

  function setTotal(total: number) {
    pagination.total = total
  }

  function resetPage() {
    pagination.page = 1
  }

  function handlePageChange(page: number) {
    pagination.page = page
  }

  function handleSizeChange(size: number) {
    pagination.pageSize = size
    pagination.page = 1
  }

  return {
    pagination,
    totalPages,
    setTotal,
    resetPage,
    handlePageChange,
    handleSizeChange,
  }
}
