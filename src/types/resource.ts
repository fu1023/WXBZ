export interface Skill {
  name: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  yearsOfExperience: number
}

export interface Certification {
  name: string
  issuingAuthority: string
  issueDate: string
  expiryDate: string
  isExpired: boolean
}

export interface Personnel {
  id: string
  name: string
  rank: string
  role: string
  unit: string
  specialty: string
  skills: Skill[]
  certifications: Certification[]
  phone: string
  email: string
  status: 'available' | 'assigned' | 'leave' | 'unavailable'
  experience: number
}

export interface SparePart {
  id: string
  name: string
  model: string
  category: string
  unit: string
  quantity: number
  minStock: number
  maxStock: number
  location: string
  supplier: string
  unitPrice: number
  status: 'in_stock' | 'low' | 'out_of_stock'
  lastRestockedAt: string
}

export interface Tool {
  id: string
  name: string
  model: string
  type: string
  status: 'available' | 'in_use' | 'maintenance' | 'retired'
  location: string
  calibrationDate: string
  calibrationCycle: number
  nextCalibrationDate: string
  lastUsedDate: string
}

export interface AllocationPlan {
  id: string
  planId: string
  planTitle: string
  personnelAssignments: PersonnelAssignment[]
  partAllocations: PartAllocation[]
  toolAssignments: ToolAssignment[]
  createdAt: string
}

export interface PersonnelAssignment {
  personnelId: string
  personnelName: string
  role: string
  startDate: string
  endDate: string
}

export interface PartAllocation {
  partId: string
  partName: string
  quantity: number
  status: 'allocated' | 'issued' | 'returned'
}

export interface ToolAssignment {
  toolId: string
  toolName: string
  checkoutDate: string
  expectedReturnDate: string
  returnedDate: string
}
