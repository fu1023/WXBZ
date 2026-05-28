import Dexie, { type Table } from 'dexie'
import type {
  Equipment,
  HealthRecord,
  FaultRecord,
  FaultPrediction,
  MaintenancePlan,
  PlanTemplate,
  ApprovalRecord,
  Personnel,
  SparePart,
  Tool,
  AllocationPlan,
  SOP,
  SafetyChecklist,
  InspectionLog,
  Course,
  TrainingMaterial,
  AssessmentRecord,
  MaintenanceSchedule,
  MaintenanceTask,
} from '@/types'

export class AppDatabase extends Dexie {
  equipment!: Table<Equipment, string>
  healthRecords!: Table<HealthRecord, string>
  faultRecords!: Table<FaultRecord, string>
  faultPredictions!: Table<FaultPrediction, string>
  maintenancePlans!: Table<MaintenancePlan, string>
  planTemplates!: Table<PlanTemplate, string>
  approvalRecords!: Table<ApprovalRecord, string>
  personnel!: Table<Personnel, string>
  spareParts!: Table<SparePart, string>
  tools!: Table<Tool, string>
  allocationPlans!: Table<AllocationPlan, string>
  sops!: Table<SOP, string>
  safetyChecklists!: Table<SafetyChecklist, string>
  inspectionLogs!: Table<InspectionLog, string>
  courses!: Table<Course, string>
  trainingMaterials!: Table<TrainingMaterial, string>
  assessmentRecords!: Table<AssessmentRecord, string>
  maintenanceSchedules!: Table<MaintenanceSchedule, string>
  maintenanceTasks!: Table<MaintenanceTask, string>

  constructor() {
    super('JY_WXBZ_DB')
    this.version(1).stores({
      equipment: 'id, category, status, healthScore',
      healthRecords: 'id, equipmentId, timestamp',
      faultRecords: 'id, equipmentId, severity',
      faultPredictions: 'id, equipmentId',
      maintenancePlans: 'id, equipmentId, status, planType',
      planTemplates: 'id, equipmentCategory',
      approvalRecords: 'id, planId',
      personnel: 'id, specialty, status',
      spareParts: 'id, category, status',
      tools: 'id, type, status',
      allocationPlans: 'id, planId',
      sops: 'id, equipmentType, category',
      safetyChecklists: 'id, equipmentType',
      inspectionLogs: 'id, equipmentId',
      courses: 'id, category',
      trainingMaterials: 'id, courseId, type',
      assessmentRecords: 'id, personnelId, courseId',
      maintenanceSchedules: 'id, equipmentId, status, type',
      maintenanceTasks: 'id, scheduleId, status',
    })
  }
}

let db: AppDatabase | null = null

export function getDB(): AppDatabase {
  if (!db) {
    db = new AppDatabase()
  }
  return db
}
