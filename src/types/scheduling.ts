import type { Priority, TaskStatus } from './common'

export interface TaskChecklistItem {
  id: string
  content: string
  isCompleted: boolean
  completedAt: string
  completedBy: string
}

export interface MaintenanceTask {
  id: string
  scheduleId: string
  scheduleTitle: string
  title: string
  description: string
  stepNumber: number
  status: TaskStatus
  assignee: string
  assigneeName: string
  priority: Priority
  estimatedDuration: number
  actualDuration: number
  startedAt: string
  completedAt: string
  checklist: TaskChecklistItem[]
  notes: string
  attachments: string[]
}

export interface MaintenanceSchedule {
  id: string
  title: string
  scheduleNumber: string
  planId: string
  planTitle: string
  equipmentId: string
  equipmentName: string
  type: 'preventive' | 'corrective' | 'inspection' | 'overhaul'
  priority: Priority
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled'
  scheduledStart: string
  scheduledEnd: string
  actualStart: string
  actualEnd: string
  assignedPersonnel: string[]
  assignedPersonnelNames: string[]
  assignedTools: string[]
  assignedToolNames: string[]
  requiredParts: { partId: string; partName: string; quantity: number }[]
  estimatedDuration: number
  description: string
  location: string
  createdAt: string
}

export interface CalendarEvent {
  id: string
  title: string
  start: string
  end: string
  equipmentName: string
  type: string
  priority: Priority
  status: string
}
