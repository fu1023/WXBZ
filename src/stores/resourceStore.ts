import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Personnel, SparePart, Tool } from '@/types'
import { getDB } from '@/api/db'
import { generateId } from '@/utils/helpers'

export const useResourceStore = defineStore('resource', () => {
  const personnel = ref<Personnel[]>([])
  const spareParts = ref<SparePart[]>([])
  const tools = ref<Tool[]>([])
  const loading = ref(false)

  async function fetchPersonnel() {
    loading.value = true
    try {
      personnel.value = await getDB().personnel.toArray()
    } finally { loading.value = false }
  }

  async function createPersonnel(data: Partial<Personnel>): Promise<Personnel> {
    const p: Personnel = {
      id: generateId(), name: data.name || '', rank: data.rank || '', role: data.role || '',
      unit: data.unit || '', specialty: data.specialty || '',
      skills: data.skills || [], certifications: data.certifications || [],
      phone: data.phone || '', email: data.email || '',
      status: data.status || 'available', experience: data.experience || 0,
    }
    await getDB().personnel.put(p)
    personnel.value.push(p)
    return p
  }

  async function updatePersonnel(id: string, data: Partial<Personnel>) {
    const existing = await getDB().personnel.get(id)
    if (!existing) return null
    const updated = { ...existing, ...data }
    await getDB().personnel.put(updated)
    const idx = personnel.value.findIndex((p) => p.id === id)
    if (idx >= 0) personnel.value[idx] = updated
    return updated
  }

  async function deletePersonnel(id: string) {
    await getDB().personnel.delete(id)
    personnel.value = personnel.value.filter((p) => p.id !== id)
  }

  async function fetchSpareParts() {
    spareParts.value = await getDB().spareParts.toArray()
  }

  async function createSparePart(data: Partial<SparePart>): Promise<SparePart> {
    const sp: SparePart = {
      id: generateId(), name: data.name || '', model: data.model || '',
      category: data.category || '', unit: data.unit || '',
      quantity: data.quantity || 0, minStock: data.minStock || 0, maxStock: data.maxStock || 0,
      location: data.location || '', supplier: data.supplier || '',
      unitPrice: data.unitPrice || 0,
      status: data.status || 'in_stock', lastRestockedAt: data.lastRestockedAt || '',
    }
    await getDB().spareParts.put(sp)
    spareParts.value.push(sp)
    return sp
  }

  async function updateSparePart(id: string, data: Partial<SparePart>) {
    const existing = await getDB().spareParts.get(id)
    if (!existing) return null
    const updated = { ...existing, ...data }
    await getDB().spareParts.put(updated)
    const idx = spareParts.value.findIndex((sp) => sp.id === id)
    if (idx >= 0) spareParts.value[idx] = updated
    return updated
  }

  async function deleteSparePart(id: string) {
    await getDB().spareParts.delete(id)
    spareParts.value = spareParts.value.filter((sp) => sp.id !== id)
  }

  async function fetchTools() {
    tools.value = await getDB().tools.toArray()
  }

  async function createTool(data: Partial<Tool>): Promise<Tool> {
    const t: Tool = {
      id: generateId(), name: data.name || '', model: data.model || '',
      type: data.type || '', status: data.status || 'available',
      location: data.location || '', calibrationDate: data.calibrationDate || '',
      calibrationCycle: data.calibrationCycle || 0, nextCalibrationDate: data.nextCalibrationDate || '',
      lastUsedDate: data.lastUsedDate || '',
    }
    await getDB().tools.put(t)
    tools.value.push(t)
    return t
  }

  async function updateTool(id: string, data: Partial<Tool>) {
    const existing = await getDB().tools.get(id)
    if (!existing) return null
    const updated = { ...existing, ...data }
    await getDB().tools.put(updated)
    const idx = tools.value.findIndex((t) => t.id === id)
    if (idx >= 0) tools.value[idx] = updated
    return updated
  }

  async function deleteTool(id: string) {
    await getDB().tools.delete(id)
    tools.value = tools.value.filter((t) => t.id !== id)
  }

  const availablePersonnel = computed(() => personnel.value.filter((p) => p.status === 'available'))
  const lowStockParts = computed(() => spareParts.value.filter((p) => p.status === 'low' || p.status === 'out_of_stock'))
  const toolsNeedCalibration = computed(() => {
    const now = new Date().toISOString().slice(0, 7)
    return tools.value.filter((t) => t.nextCalibrationDate && t.nextCalibrationDate <= now)
  })

  return {
    personnel, spareParts, tools, loading,
    fetchPersonnel, createPersonnel, updatePersonnel, deletePersonnel,
    fetchSpareParts, createSparePart, updateSparePart, deleteSparePart,
    fetchTools, createTool, updateTool, deleteTool,
    availablePersonnel, lowStockParts, toolsNeedCalibration,
  }
})
