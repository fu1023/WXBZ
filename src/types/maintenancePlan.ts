import type { Priority, PlanStatus } from './common'

export interface PlanStep {
  stepNumber: number
  title: string
  description: string
  duration: number
  requiredSkills: string[]
  requiredTools: string[]
  safetyNotes: string[]
}

export interface RequiredResource {
  resourceType: 'personnel' | 'spare_part' | 'tool'
  resourceId: string
  resourceName: string
  quantity: number
}

export interface ApprovalRecord {
  id: string
  planId: string
  planTitle: string
  reviewer: string
  action: 'submitted' | 'approved' | 'rejected' | 'returned'
  comment: string
  timestamp: string
}

export interface ApprovalInfo {
  status: 'pending' | 'approved' | 'rejected'
  reviewerId: string
  reviewerName: string
  comment: string
  reviewedAt: string
  history: ApprovalRecord[]
}

export interface MaintenancePlan {
  id: string
  title: string
  planNumber: string
  equipmentId: string
  equipmentName: string
  planType: 'preventive' | 'corrective' | 'condition-based' | 'overhaul'
  priority: Priority
  status: PlanStatus
  description: string
  objectives: string[]
  steps: PlanStep[]
  requiredResources: RequiredResource[]
  estimatedDuration: number
  estimatedCost: number
  startDate: string
  endDate: string
  templateId: string
  attachments: string[]
  approval: ApprovalInfo
  createdBy: string
  createdAt: string
  updatedAt: string
}

export interface PlanTemplate {
  id: string
  name: string
  description: string
  equipmentCategory: string
  planType: string
  steps: PlanStep[]
  requiredResources: RequiredResource[]
  estimatedDuration: number
  version: string
  createdAt: string
  updatedAt: string
}
