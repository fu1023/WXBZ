import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Equipment, HealthRecord, FaultRecord, FaultPrediction } from '@/types'
import { getDB } from '@/api/db'
import { MAIN_EQUIPMENT_ID } from '@/api/mock-data'

export const useEquipmentStore = defineStore('equipment', () => {
  const equipment = ref<Equipment | null>(null)
  const healthRecords = ref<HealthRecord[]>([])
  const faultRecords = ref<FaultRecord[]>([])
  const predictions = ref<FaultPrediction[]>([])
  const loading = ref(false)

  async function fetchEquipment() {
    loading.value = true
    try {
      equipment.value = (await getDB().equipment.get(MAIN_EQUIPMENT_ID)) || null
    } finally {
      loading.value = false
    }
  }

  async function updateEquipment(data: Partial<Equipment>) {
    if (!equipment.value) return
    const updated = { ...equipment.value, ...data, updatedAt: new Date().toISOString() }
    await getDB().equipment.put(updated)
    equipment.value = updated
  }

  async function fetchHealthRecords() {
    healthRecords.value = await getDB().healthRecords
      .where('equipmentId').equals(MAIN_EQUIPMENT_ID)
      .reverse().sortBy('timestamp')
  }

  async function addHealthRecord(record: HealthRecord) {
    await getDB().healthRecords.put(record)
    healthRecords.value.unshift(record)
  }

  async function fetchFaultRecords() {
    faultRecords.value = await getDB().faultRecords
      .where('equipmentId').equals(MAIN_EQUIPMENT_ID)
      .reverse().sortBy('detectedAt')
  }

  async function addFaultRecord(record: FaultRecord) {
    await getDB().faultRecords.put(record)
    faultRecords.value.unshift(record)
  }

  async function updateFaultRecord(id: string, data: Partial<FaultRecord>) {
    const existing = await getDB().faultRecords.get(id)
    if (!existing) return
    const updated = { ...existing, ...data }
    await getDB().faultRecords.put(updated)
    const idx = faultRecords.value.findIndex((r) => r.id === id)
    if (idx >= 0) faultRecords.value[idx] = updated
  }

  async function fetchPredictions() {
    predictions.value = await getDB().faultPredictions
      .where('equipmentId').equals(MAIN_EQUIPMENT_ID)
      .toArray()
  }

  const alertCount = computed(() => faultRecords.value.filter((r) => !r.resolvedAt).length)
  const recentFaults = computed(() => faultRecords.value.slice(0, 5))
  const healthTrend = computed(() => healthRecords.value.slice(0, 15).map((r) => ({
    date: r.timestamp.slice(0, 10),
    score: r.overallScore,
  })).reverse())

  return {
    equipment, healthRecords, faultRecords, predictions, loading,
    fetchEquipment, updateEquipment,
    fetchHealthRecords, addHealthRecord,
    fetchFaultRecords, addFaultRecord, updateFaultRecord,
    fetchPredictions,
    alertCount, recentFaults, healthTrend,
  }
})
