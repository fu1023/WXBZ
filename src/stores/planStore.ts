import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { MaintenancePlan, PlanTemplate, ApprovalRecord } from '@/types'
import { PlanStatus } from '@/types'
import { getDB } from '@/api/db'
import { generateId, generatePlanNumber } from '@/utils/helpers'

export const usePlanStore = defineStore('plan', () => {
  const plans = ref<MaintenancePlan[]>([])
  const templates = ref<PlanTemplate[]>([])
  const approvals = ref<ApprovalRecord[]>([])
  const currentPlan = ref<MaintenancePlan | null>(null)
  const loading = ref(false)

  async function fetchPlans() {
    loading.value = true
    try {
      plans.value = await getDB().maintenancePlans.reverse().sortBy('createdAt')
    } finally {
      loading.value = false
    }
  }

  async function fetchPlanById(id: string) {
    currentPlan.value = (await getDB().maintenancePlans.get(id)) || null
    return currentPlan.value
  }

  async function createPlan(data: Partial<MaintenancePlan>): Promise<MaintenancePlan> {
    const plan: MaintenancePlan = {
      id: generateId(),
      title: data.title || '',
      planNumber: generatePlanNumber(),
      equipmentId: data.equipmentId || '',
      equipmentName: data.equipmentName || '',
      planType: data.planType || 'preventive',
      priority: data.priority || 'medium' as any,
      status: PlanStatus.DRAFT,
      description: data.description || '',
      objectives: data.objectives || [],
      steps: data.steps || [],
      requiredResources: data.requiredResources || [],
      estimatedDuration: data.estimatedDuration || 0,
      estimatedCost: data.estimatedCost || 0,
      startDate: data.startDate || '',
      endDate: data.endDate || '',
      templateId: data.templateId || '',
      attachments: [],
      approval: { status: 'pending', reviewerId: '', reviewerName: '', comment: '', reviewedAt: '', history: [] },
      createdBy: data.createdBy || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    await getDB().maintenancePlans.put(plan)
    plans.value.unshift(plan)
    return plan
  }

  async function updatePlan(id: string, data: Partial<MaintenancePlan>) {
    const existing = await getDB().maintenancePlans.get(id)
    if (!existing) return null
    const updated = { ...existing, ...data, updatedAt: new Date().toISOString() }
    await getDB().maintenancePlans.put(updated)
    const idx = plans.value.findIndex((p) => p.id === id)
    if (idx >= 0) plans.value[idx] = updated
    return updated
  }

  async function deletePlan(id: string) {
    await getDB().maintenancePlans.delete(id)
    plans.value = plans.value.filter((p) => p.id !== id)
  }

  async function submitForApproval(id: string) {
    const plan = await getDB().maintenancePlans.get(id)
    if (!plan) return
    const record: ApprovalRecord = {
      id: generateId(), planId: id, planTitle: plan.title,
      reviewer: plan.createdBy, action: 'submitted',
      comment: '提交审批', timestamp: new Date().toISOString(),
    }
    await getDB().approvalRecords.put(record)
    plan.status = PlanStatus.PENDING
    plan.approval.history.push(record)
    plan.updatedAt = new Date().toISOString()
    await getDB().maintenancePlans.put(plan)
    await fetchPlans()
  }

  async function approvePlan(id: string, reviewerName: string, comment: string) {
    const plan = await getDB().maintenancePlans.get(id)
    if (!plan) return
    const record: ApprovalRecord = {
      id: generateId(), planId: id, planTitle: plan.title,
      reviewer: reviewerName, action: 'approved',
      comment, timestamp: new Date().toISOString(),
    }
    await getDB().approvalRecords.put(record)
    plan.status = PlanStatus.APPROVED
    plan.approval.status = 'approved'
    plan.approval.reviewerName = reviewerName
    plan.approval.comment = comment
    plan.approval.reviewedAt = new Date().toISOString()
    plan.approval.history.push(record)
    plan.updatedAt = new Date().toISOString()
    await getDB().maintenancePlans.put(plan)
    await fetchPlans()
  }

  async function rejectPlan(id: string, reviewerName: string, comment: string) {
    const plan = await getDB().maintenancePlans.get(id)
    if (!plan) return
    const record: ApprovalRecord = {
      id: generateId(), planId: id, planTitle: plan.title,
      reviewer: reviewerName, action: 'rejected',
      comment, timestamp: new Date().toISOString(),
    }
    await getDB().approvalRecords.put(record)
    plan.status = PlanStatus.REJECTED
    plan.approval.status = 'rejected'
    plan.approval.reviewerName = reviewerName
    plan.approval.comment = comment
    plan.approval.reviewedAt = new Date().toISOString()
    plan.approval.history.push(record)
    plan.updatedAt = new Date().toISOString()
    await getDB().maintenancePlans.put(plan)
    await fetchPlans()
  }

  async function fetchTemplates() {
    templates.value = await getDB().planTemplates.toArray()
  }

  async function createTemplate(data: Partial<PlanTemplate>): Promise<PlanTemplate> {
    const tpl: PlanTemplate = {
      id: generateId(), name: data.name || '', description: data.description || '',
      equipmentCategory: data.equipmentCategory || '', planType: data.planType || 'preventive',
      steps: data.steps || [], requiredResources: data.requiredResources || [],
      estimatedDuration: data.estimatedDuration || 0,
      version: '1.0', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    }
    await getDB().planTemplates.put(tpl)
    templates.value.unshift(tpl)
    return tpl
  }

  async function fetchApprovals() {
    approvals.value = await getDB().approvalRecords.reverse().sortBy('timestamp')
  }

  const pendingApprovalCount = computed(() => plans.value.filter((p) => p.status === PlanStatus.PENDING).length)
  const draftCount = computed(() => plans.value.filter((p) => p.status === PlanStatus.DRAFT).length)
  const inProgressCount = computed(() => plans.value.filter((p) => p.status === PlanStatus.IN_PROGRESS).length)

  return {
    plans, templates, approvals, currentPlan, loading,
    fetchPlans, fetchPlanById, createPlan, updatePlan, deletePlan,
    submitForApproval, approvePlan, rejectPlan,
    fetchTemplates, createTemplate,
    fetchApprovals,
    pendingApprovalCount, draftCount, inProgressCount,
  }
})
