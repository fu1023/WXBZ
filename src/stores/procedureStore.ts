import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { SOP, SafetyChecklist, InspectionLog } from '@/types'
import { getDB } from '@/api/db'
import { generateId, generateSOPCode } from '@/utils/helpers'

export const useProcedureStore = defineStore('procedure', () => {
  const sops = ref<SOP[]>([])
  const currentSOP = ref<SOP | null>(null)
  const safetyChecklists = ref<SafetyChecklist[]>([])
  const inspectionLogs = ref<InspectionLog[]>([])
  const loading = ref(false)

  const activeGuide = ref<{ sopId: string; currentStep: number } | null>(null)

  async function fetchSOPs() {
    loading.value = true
    try {
      sops.value = await getDB().sops.toArray()
    } finally { loading.value = false }
  }

  async function fetchSOPById(id: string) {
    currentSOP.value = (await getDB().sops.get(id)) || null
    return currentSOP.value
  }

  async function createSOP(data: Partial<SOP>): Promise<SOP> {
    const sop: SOP = {
      id: generateId(), title: data.title || '', code: generateSOPCode(),
      equipmentType: data.equipmentType || '', category: data.category || '',
      description: data.description || '', version: '1.0',
      status: data.status || 'draft',
      steps: data.steps || [], safetyChecklist: data.safetyChecklist || [],
      attachments: data.attachments || [], prerequisites: data.prerequisites || [],
      estimatedDuration: data.estimatedDuration || 0,
      difficulty: data.difficulty || 'intermediate',
      author: data.author || '', createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(), publishedAt: '',
    }
    await getDB().sops.put(sop)
    sops.value.unshift(sop)
    return sop
  }

  async function updateSOP(id: string, data: Partial<SOP>) {
    const existing = await getDB().sops.get(id)
    if (!existing) return null
    const updated = { ...existing, ...data, updatedAt: new Date().toISOString() }
    await getDB().sops.put(updated)
    const idx = sops.value.findIndex((s) => s.id === id)
    if (idx >= 0) sops.value[idx] = updated
    return updated
  }

  async function deleteSOP(id: string) {
    await getDB().sops.delete(id)
    sops.value = sops.value.filter((s) => s.id !== id)
  }

  function startGuide(sopId: string) {
    activeGuide.value = { sopId, currentStep: 0 }
  }

  function nextStep() {
    if (!activeGuide.value || !currentSOP.value) return
    if (activeGuide.value.currentStep < currentSOP.value.steps.length - 1) {
      activeGuide.value.currentStep++
    }
  }

  function previousStep() {
    if (!activeGuide.value) return
    if (activeGuide.value.currentStep > 0) {
      activeGuide.value.currentStep--
    }
  }

  function stopGuide() {
    activeGuide.value = null
  }

  async function fetchSafetyChecklists() {
    safetyChecklists.value = await getDB().safetyChecklists.toArray()
  }

  async function fetchInspectionLogs() {
    inspectionLogs.value = await getDB().inspectionLogs.toArray()
  }

  const currentGuideStep = () => {
    if (!activeGuide.value || !currentSOP.value) return null
    return currentSOP.value.steps[activeGuide.value.currentStep] || null
  }

  const guideProgress = () => {
    if (!activeGuide.value || !currentSOP.value) return 0
    return Math.round(((activeGuide.value.currentStep + 1) / currentSOP.value.steps.length) * 100)
  }

  return {
    sops, currentSOP, safetyChecklists, inspectionLogs, loading, activeGuide,
    fetchSOPs, fetchSOPById, createSOP, updateSOP, deleteSOP,
    startGuide, nextStep, previousStep, stopGuide, currentGuideStep, guideProgress,
    fetchSafetyChecklists, fetchInspectionLogs,
  }
})
