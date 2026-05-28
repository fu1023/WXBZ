import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { MaintenanceSchedule, MaintenanceTask } from '@/types'
import { TaskStatus } from '@/types'
import { getDB } from '@/api/db'
import { generateId, generateScheduleNumber } from '@/utils/helpers'

export const useSchedulingStore = defineStore('scheduling', () => {
  const schedules = ref<MaintenanceSchedule[]>([])
  const tasks = ref<MaintenanceTask[]>([])
  const currentSchedule = ref<MaintenanceSchedule | null>(null)
  const loading = ref(false)

  async function fetchSchedules() {
    loading.value = true
    try {
      schedules.value = await getDB().maintenanceSchedules.reverse().sortBy('scheduledStart')
    } finally { loading.value = false }
  }

  async function fetchScheduleById(id: string) {
    currentSchedule.value = (await getDB().maintenanceSchedules.get(id)) || null
    return currentSchedule.value
  }

  async function createSchedule(data: Partial<MaintenanceSchedule>): Promise<MaintenanceSchedule> {
    const s: MaintenanceSchedule = {
      id: generateId(), title: data.title || '', scheduleNumber: generateScheduleNumber(),
      planId: data.planId || '', planTitle: data.planTitle || '',
      equipmentId: data.equipmentId || '', equipmentName: data.equipmentName || '',
      type: data.type || 'preventive', priority: data.priority || 'medium' as any,
      status: 'planned', scheduledStart: data.scheduledStart || '', scheduledEnd: data.scheduledEnd || '',
      actualStart: '', actualEnd: '',
      assignedPersonnel: data.assignedPersonnel || [], assignedPersonnelNames: data.assignedPersonnelNames || [],
      assignedTools: data.assignedTools || [], assignedToolNames: data.assignedToolNames || [],
      requiredParts: data.requiredParts || [],
      estimatedDuration: data.estimatedDuration || 0,
      description: data.description || '', location: data.location || '',
      createdAt: new Date().toISOString(),
    }
    await getDB().maintenanceSchedules.put(s)
    schedules.value.unshift(s)
    return s
  }

  async function updateSchedule(id: string, data: Partial<MaintenanceSchedule>) {
    const existing = await getDB().maintenanceSchedules.get(id)
    if (!existing) return null
    const updated = { ...existing, ...data }
    await getDB().maintenanceSchedules.put(updated)
    const idx = schedules.value.findIndex((s) => s.id === id)
    if (idx >= 0) schedules.value[idx] = updated
    return updated
  }

  async function deleteSchedule(id: string) {
    await getDB().maintenanceSchedules.delete(id)
    schedules.value = schedules.value.filter((s) => s.id !== id)
  }

  async function fetchTasks(scheduleId?: string) {
    if (scheduleId) {
      tasks.value = await getDB().maintenanceTasks.where('scheduleId').equals(scheduleId).toArray()
    } else {
      tasks.value = await getDB().maintenanceTasks.toArray()
    }
  }

  async function updateTaskStatus(id: string, status: TaskStatus) {
    const task = await getDB().maintenanceTasks.get(id)
    if (!task) return
    task.status = status
    if (status === TaskStatus.IN_PROGRESS && !task.startedAt) {
      task.startedAt = new Date().toISOString()
    }
    if (status === TaskStatus.COMPLETED) {
      task.completedAt = new Date().toISOString()
    }
    await getDB().maintenanceTasks.put(task)
    const idx = tasks.value.findIndex((t) => t.id === id)
    if (idx >= 0) tasks.value[idx] = task
  }

  async function updateTaskChecklist(taskId: string, checklistItemId: string, completed: boolean, completedBy: string) {
    const task = await getDB().maintenanceTasks.get(taskId)
    if (!task) return
    const item = task.checklist.find((c) => c.id === checklistItemId)
    if (!item) return
    item.isCompleted = completed
    item.completedAt = completed ? new Date().toISOString() : ''
    item.completedBy = completed ? completedBy : ''
    await getDB().maintenanceTasks.put(task)
    const idx = tasks.value.findIndex((t) => t.id === taskId)
    if (idx >= 0) tasks.value[idx] = task
  }

  const todoTasks = computed(() => tasks.value.filter((t) => t.status === TaskStatus.TODO))
  const inProgressTasks = computed(() => tasks.value.filter((t) => t.status === TaskStatus.IN_PROGRESS))
  const completedTasks = computed(() => tasks.value.filter((t) => t.status === TaskStatus.COMPLETED))
  const upcomingSchedules = computed(() => schedules.value.filter((s) => s.status === 'planned').slice(0, 5))

  return {
    schedules, tasks, currentSchedule, loading,
    fetchSchedules, fetchScheduleById, createSchedule, updateSchedule, deleteSchedule,
    fetchTasks, updateTaskStatus, updateTaskChecklist,
    todoTasks, inProgressTasks, completedTasks, upcomingSchedules,
  }
})
