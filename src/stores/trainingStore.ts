import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Course, TrainingMaterial, AssessmentRecord } from '@/types'
import { getDB } from '@/api/db'
import { generateId, generateCourseCode } from '@/utils/helpers'

export const useTrainingStore = defineStore('training', () => {
  const courses = ref<Course[]>([])
  const materials = ref<TrainingMaterial[]>([])
  const assessments = ref<AssessmentRecord[]>([])
  const currentCourse = ref<Course | null>(null)
  const loading = ref(false)

  async function fetchCourses() {
    loading.value = true
    try {
      courses.value = await getDB().courses.toArray()
    } finally { loading.value = false }
  }

  async function fetchCourseById(id: string) {
    currentCourse.value = (await getDB().courses.get(id)) || null
    return currentCourse.value
  }

  async function createCourse(data: Partial<Course>): Promise<Course> {
    const c: Course = {
      id: generateId(), title: data.title || '', code: generateCourseCode(),
      category: data.category || 'theory', description: data.description || '',
      objectives: data.objectives || [], content: data.content || [],
      duration: data.duration || 0, instructor: data.instructor || '',
      prerequisites: data.prerequisites || [], equipmentTypes: data.equipmentTypes || [],
      materials: data.materials || [], status: data.status || 'draft',
      maxStudents: data.maxStudents || 0,
      enrolledCount: data.enrolledCount || 0, completionRate: data.completionRate || 0,
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    }
    await getDB().courses.put(c)
    courses.value.unshift(c)
    return c
  }

  async function updateCourse(id: string, data: Partial<Course>) {
    const existing = await getDB().courses.get(id)
    if (!existing) return null
    const updated = { ...existing, ...data, updatedAt: new Date().toISOString() }
    await getDB().courses.put(updated)
    const idx = courses.value.findIndex((c) => c.id === id)
    if (idx >= 0) courses.value[idx] = updated
    return updated
  }

  async function deleteCourse(id: string) {
    await getDB().courses.delete(id)
    courses.value = courses.value.filter((c) => c.id !== id)
  }

  async function fetchMaterials() {
    materials.value = await getDB().trainingMaterials.toArray()
  }

  async function createMaterial(data: Partial<TrainingMaterial>): Promise<TrainingMaterial> {
    const m: TrainingMaterial = {
      id: generateId(), title: data.title || '', type: data.type || 'document',
      format: data.format || '', description: data.description || '',
      fileSize: data.fileSize || 0, tags: data.tags || [],
      courseId: data.courseId || '', uploadDate: new Date().toISOString(),
      downloadCount: 0,
    }
    await getDB().trainingMaterials.put(m)
    materials.value.unshift(m)
    return m
  }

  async function deleteMaterial(id: string) {
    await getDB().trainingMaterials.delete(id)
    materials.value = materials.value.filter((m) => m.id !== id)
  }

  async function fetchAssessments() {
    assessments.value = await getDB().assessmentRecords.toArray()
  }

  async function createAssessment(data: Partial<AssessmentRecord>): Promise<AssessmentRecord> {
    const a: AssessmentRecord = {
      id: generateId(), personnelId: data.personnelId || '',
      personnelName: data.personnelName || '',
      courseId: data.courseId || '', courseTitle: data.courseTitle || '',
      type: data.type || 'theory', score: data.score || 0, maxScore: data.maxScore || 100,
      percentage: data.percentage || 0, grade: data.grade || 'pass',
      status: data.status || 'pending', takenAt: data.takenAt || new Date().toISOString(),
      evaluator: data.evaluator || '', remarks: data.remarks || '',
      skillResults: data.skillResults || [],
    }
    await getDB().assessmentRecords.put(a)
    assessments.value.unshift(a)
    return a
  }

  const publishedCourses = computed(() => courses.value.filter((c) => c.status === 'published'))
  const averageScore = computed(() => {
    if (assessments.value.length === 0) return 0
    return Math.round(assessments.value.reduce((s, a) => s + a.percentage, 0) / assessments.value.length)
  })

  return {
    courses, materials, assessments, currentCourse, loading,
    fetchCourses, fetchCourseById, createCourse, updateCourse, deleteCourse,
    fetchMaterials, createMaterial, deleteMaterial,
    fetchAssessments, createAssessment,
    publishedCourses, averageScore,
  }
})
