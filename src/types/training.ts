export interface CourseSection {
  id: string
  title: string
  type: 'lecture' | 'demonstration' | 'hands-on' | 'assessment'
  content: string
  duration: number
  materials: string[]
  order: number
}

export interface TrainingMaterial {
  id: string
  title: string
  type: 'document' | 'video' | 'presentation' | 'manual' | 'reference'
  format: string
  description: string
  fileSize: number
  tags: string[]
  courseId: string
  uploadDate: string
  downloadCount: number
}

export interface Course {
  id: string
  title: string
  code: string
  category: 'theory' | 'practical' | 'simulation' | 'combined'
  description: string
  objectives: string[]
  content: CourseSection[]
  duration: number
  instructor: string
  prerequisites: string[]
  equipmentTypes: string[]
  materials: TrainingMaterial[]
  status: 'draft' | 'published' | 'archived'
  maxStudents: number
  enrolledCount: number
  completionRate: number
  createdAt: string
  updatedAt: string
}

export interface SkillAssessmentResult {
  skillName: string
  score: number
  maxScore: number
  comment: string
}

export interface AssessmentRecord {
  id: string
  personnelId: string
  personnelName: string
  courseId: string
  courseTitle: string
  type: 'theory' | 'practical' | 'comprehensive'
  score: number
  maxScore: number
  percentage: number
  grade: 'excellent' | 'good' | 'pass' | 'fail'
  status: 'pending' | 'completed' | 'failed'
  takenAt: string
  evaluator: string
  remarks: string
  skillResults: SkillAssessmentResult[]
}
