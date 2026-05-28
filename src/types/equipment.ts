import type { EquipmentStatus } from './common'

export interface EquipmentParameter {
  name: string
  value: number
  unit: string
  thresholdMin: number
  thresholdMax: number
  normalRange: string
}

export interface Equipment {
  id: string
  name: string
  model: string
  serialNumber: string
  category: string
  subCategory: string
  location: string
  unit: string
  status: EquipmentStatus
  healthScore: number
  installDate: string
  lastMaintenanceDate: string
  nextMaintenanceDate: string
  serviceLife: number
  usageHours: number
  manufacturer: string
  parameters: EquipmentParameter[]
  description: string
  createdAt: string
  updatedAt: string
}

export interface HealthMetric {
  name: string
  value: number
  unit: string
  status: 'normal' | 'warning' | 'alarm'
  thresholdMin: number
  thresholdMax: number
}

export interface HealthRecord {
  id: string
  equipmentId: string
  equipmentName: string
  timestamp: string
  metrics: HealthMetric[]
  overallScore: number
  level: 'excellent' | 'good' | 'fair' | 'poor' | 'critical'
  notes: string
}

export interface FaultRecord {
  id: string
  equipmentId: string
  equipmentName: string
  faultCode: string
  faultType: string
  description: string
  severity: 'minor' | 'major' | 'critical'
  detectedAt: string
  resolvedAt: string
  rootCause: string
  resolution: string
  responsiblePerson: string
  downtime: number
}

export interface FaultPrediction {
  id: string
  equipmentId: string
  equipmentName: string
  predictedFaultType: string
  probability: number
  predictedTimeframe: string
  confidence: number
  contributingFactors: string[]
  recommendedAction: string
}

export interface EquipmentCategory {
  label: string
  value: string
  children?: EquipmentCategory[]
}
