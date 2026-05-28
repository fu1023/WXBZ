<template>
  <el-tag :type="tagType" :size="size" :effect="effect">
    {{ text }}
  </el-tag>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  PlanStatusMap,
  PlanStatusColor,
  EquipmentStatusMap,
  EquipmentStatusColor,
  PriorityMap,
  PriorityColor,
  TaskStatusMap,
  TaskStatusColor,
  PersonnelStatusMap,
  PartStatusMap,
  ToolStatusMap,
} from '@/types'

type TagCategory = 'plan' | 'equipment' | 'priority' | 'task' | 'personnel' | 'part' | 'tool'

const props = withDefaults(defineProps<{
  category: TagCategory
  status: string
  size?: '' | 'small' | 'large'
  effect?: 'dark' | 'light' | 'plain'
}>(), { size: '', effect: 'light' })

const statusMaps: Record<TagCategory, Record<string, string>> = {
  plan: PlanStatusMap, equipment: EquipmentStatusMap, priority: PriorityMap,
  task: TaskStatusMap, personnel: PersonnelStatusMap, part: PartStatusMap, tool: ToolStatusMap,
}

const text = computed(() => statusMaps[props.category]?.[props.status] || props.status)

const tagType = computed(() => {
  const m: Record<string, string> = {
    plan: PlanStatusColor[props.status],
    equipment: EquipmentStatusColor[props.status],
    priority: PriorityColor[props.status],
    task: TaskStatusColor[props.status],
  }
  const color = m[props.category]
  if (!color) return 'info'
  if (color === '#C0392B') return 'danger'
  if (color === '#E67E22') return 'warning'
  if (color === '#2E7D32') return 'success'
  if (color === '#409EFF') return 'primary'
  if (color === '#909399') return 'info'
  return 'info'
})
</script>
