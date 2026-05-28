import { reactive, watch, type Ref } from 'vue'
import { useDebounceFn } from '@vueuse/core'

interface FilterState {
  keyword: string
  [key: string]: any
}

export function useSearchFilter(
  initialFilters: FilterState,
  onFilterChange: (filters: FilterState) => void
) {
  const filters = reactive<FilterState>({ ...initialFilters })

  const debouncedSearch = useDebounceFn(() => {
    onFilterChange({ ...filters })
  }, 300)

  watch(
    () => filters.keyword,
    () => debouncedSearch()
  )

  function handleSearch() {
    onFilterChange({ ...filters })
  }

  function handleReset() {
    Object.keys(filters).forEach((key) => {
      if (key in initialFilters) {
        ;(filters as any)[key] = (initialFilters as any)[key]
      }
    })
    onFilterChange({ ...filters })
  }

  function updateFilter(key: string, value: any, immediate = false) {
    ;(filters as any)[key] = value
    if (immediate) {
      onFilterChange({ ...filters })
    }
  }

  return { filters, handleSearch, handleReset, updateFilter }
}
