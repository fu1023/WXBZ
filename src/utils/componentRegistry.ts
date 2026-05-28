import { defineAsyncComponent } from 'vue'

const registry: Record<string, () => Promise<any>> = {
  Dashboard: () => import('@/views/Dashboard/DashboardView.vue'),
  EquipmentHealth: () => import('@/views/EquipmentHealth/EquipmentHealthView.vue'),
  TrendAnalysis: () => import('@/views/EquipmentHealth/TrendAnalysisView.vue'),
  FaultHistory: () => import('@/views/EquipmentHealth/FaultHistoryView.vue'),
  FaultPrediction: () => import('@/views/EquipmentHealth/FaultPredictionView.vue'),
  PlanList: () => import('@/views/MaintenancePlan/PlanListView.vue'),
  PlanDetail: () => import('@/views/MaintenancePlan/PlanDetailView.vue'),
  PlanEditor: () => import('@/views/MaintenancePlan/PlanEditorView.vue'),
  TemplateList: () => import('@/views/MaintenancePlan/TemplateListView.vue'),
  TemplateEditor: () => import('@/views/MaintenancePlan/TemplateEditorView.vue'),
  ApprovalWorkflow: () => import('@/views/MaintenancePlan/ApprovalWorkflowView.vue'),
  PersonnelList: () => import('@/views/ResourceAllocation/PersonnelListView.vue'),
  SpareParts: () => import('@/views/ResourceAllocation/SparePartsView.vue'),
  ToolManagement: () => import('@/views/ResourceAllocation/ToolManagementView.vue'),
  SOPList: () => import('@/views/OperationProcedure/SOPListView.vue'),
  SOPDetail: () => import('@/views/OperationProcedure/SOPDetailView.vue'),
  SOPEditor: () => import('@/views/OperationProcedure/SOPEditorView.vue'),
  StepGuide: () => import('@/views/OperationProcedure/StepGuideView.vue'),
  SafetyChecklist: () => import('@/views/OperationProcedure/SafetyChecklistView.vue'),
  ScheduleList: () => import('@/views/MaintenanceScheduling/ScheduleListView.vue'),
  ScheduleEditor: () => import('@/views/MaintenanceScheduling/ScheduleEditorView.vue'),
  TaskBoard: () => import('@/views/MaintenanceScheduling/TaskBoardView.vue'),
  CourseList: () => import('@/views/Training/CourseListView.vue'),
  CourseDetail: () => import('@/views/Training/CourseDetailView.vue'),
  CourseEditor: () => import('@/views/Training/CourseEditorView.vue'),
  MaterialLibrary: () => import('@/views/Training/MaterialLibraryView.vue'),
  SkillAssessment: () => import('@/views/Training/SkillAssessmentView.vue'),
}

export function getComponent(name: string) {
  const loader = registry[name]
  if (!loader) return null
  return defineAsyncComponent(loader)
}

export function getRegisteredNames(): string[] {
  return Object.keys(registry)
}
