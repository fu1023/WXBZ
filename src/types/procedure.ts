export interface SOPStep {
  id: string
  stepNumber: number
  title: string
  description: string
  imageUrls: string[]
  duration: number
  requiredTools: string[]
  safetyNotes: string[]
  warningLevel: 'none' | 'caution' | 'warning' | 'danger'
}

export interface SOPChecklistItem {
  id: string
  category: string
  content: string
  isRequired: boolean
  order: number
}

export interface SOP {
  id: string
  title: string
  code: string
  equipmentType: string
  category: string
  description: string
  version: string
  status: 'draft' | 'published' | 'archived'
  steps: SOPStep[]
  safetyChecklist: SOPChecklistItem[]
  attachments: string[]
  prerequisites: string[]
  estimatedDuration: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  author: string
  createdAt: string
  updatedAt: string
  publishedAt: string
}

export interface SafetyChecklist {
  id: string
  title: string
  equipmentType: string
  items: SOPChecklistItem[]
  createdAt: string
  updatedAt: string
}

export interface InspectionLog {
  id: string
  checklistId: string
  checklistTitle: string
  equipmentId: string
  equipmentName: string
  inspector: string
  inspectedAt: string
  results: { itemId: string; passed: boolean; remarks: string }[]
  overallResult: 'passed' | 'conditional' | 'failed'
  duration: number
}
