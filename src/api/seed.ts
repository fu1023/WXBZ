import { getDB } from './db'
import {
  mainEquipment, seedHealthRecords, seedFaultRecords, seedFaultPredictions,
  seedPlans, seedTemplates, seedApprovalRecords,
  seedPersonnel, seedSpareParts, seedTools,
  seedSOPs, seedSafetyChecklists, seedInspectionLogs,
  seedCourses, seedMaterials, seedAssessments,
  seedSchedules, seedTasks,
} from './mock-data'

export async function seedAllData(force = false) {
  const db = getDB()

  const seedMap: [string, () => Promise<number>][] = [
    ['equipment', async () => {
      if (force || (await db.equipment.count()) === 0) {
        await db.equipment.put(mainEquipment)
        return 1
      }
      return 0
    }],
    ['healthRecords', async () => {
      if (force || (await db.healthRecords.count()) === 0) {
        await db.healthRecords.bulkPut(seedHealthRecords)
        return seedHealthRecords.length
      }
      return 0
    }],
    ['faultRecords', async () => {
      if (force || (await db.faultRecords.count()) === 0) {
        await db.faultRecords.bulkPut(seedFaultRecords)
        return seedFaultRecords.length
      }
      return 0
    }],
    ['faultPredictions', async () => {
      if (force || (await db.faultPredictions.count()) === 0) {
        await db.faultPredictions.bulkPut(seedFaultPredictions)
        return seedFaultPredictions.length
      }
      return 0
    }],
    ['plans', async () => {
      if (force || (await db.maintenancePlans.count()) === 0) {
        await db.maintenancePlans.bulkPut(seedPlans)
        return seedPlans.length
      }
      return 0
    }],
    ['templates', async () => {
      if (force || (await db.planTemplates.count()) === 0) {
        await db.planTemplates.bulkPut(seedTemplates)
        return seedTemplates.length
      }
      return 0
    }],
    ['approvalRecords', async () => {
      if (force || (await db.approvalRecords.count()) === 0) {
        await db.approvalRecords.bulkPut(seedApprovalRecords)
        return seedApprovalRecords.length
      }
      return 0
    }],
    ['personnel', async () => {
      if (force || (await db.personnel.count()) === 0) {
        await db.personnel.bulkPut(seedPersonnel)
        return seedPersonnel.length
      }
      return 0
    }],
    ['spareParts', async () => {
      if (force || (await db.spareParts.count()) === 0) {
        await db.spareParts.bulkPut(seedSpareParts)
        return seedSpareParts.length
      }
      return 0
    }],
    ['tools', async () => {
      if (force || (await db.tools.count()) === 0) {
        await db.tools.bulkPut(seedTools)
        return seedTools.length
      }
      return 0
    }],
    ['sops', async () => {
      if (force || (await db.sops.count()) === 0) {
        await db.sops.bulkPut(seedSOPs)
        return seedSOPs.length
      }
      return 0
    }],
    ['safetyChecklists', async () => {
      if (force || (await db.safetyChecklists.count()) === 0) {
        await db.safetyChecklists.bulkPut(seedSafetyChecklists)
        return seedSafetyChecklists.length
      }
      return 0
    }],
    ['inspectionLogs', async () => {
      if (force || (await db.inspectionLogs.count()) === 0) {
        await db.inspectionLogs.bulkPut(seedInspectionLogs)
        return seedInspectionLogs.length
      }
      return 0
    }],
    ['courses', async () => {
      if (force || (await db.courses.count()) === 0) {
        await db.courses.bulkPut(seedCourses)
        return seedCourses.length
      }
      return 0
    }],
    ['materials', async () => {
      if (force || (await db.trainingMaterials.count()) === 0) {
        await db.trainingMaterials.bulkPut(seedMaterials)
        return seedMaterials.length
      }
      return 0
    }],
    ['assessments', async () => {
      if (force || (await db.assessmentRecords.count()) === 0) {
        await db.assessmentRecords.bulkPut(seedAssessments)
        return seedAssessments.length
      }
      return 0
    }],
    ['schedules', async () => {
      if (force || (await db.maintenanceSchedules.count()) === 0) {
        await db.maintenanceSchedules.bulkPut(seedSchedules)
        return seedSchedules.length
      }
      return 0
    }],
    ['tasks', async () => {
      if (force || (await db.maintenanceTasks.count()) === 0) {
        await db.maintenanceTasks.bulkPut(seedTasks)
        return seedTasks.length
      }
      return 0
    }],
  ]

  const results: string[] = []
  for (const [name, fn] of seedMap) {
    const count = await fn()
    if (count > 0) results.push(`${name}: ${count}`)
  }

  if (results.length > 0) {
    console.log(`Seed data loaded: ${results.join(', ')}`)
  }

  return results
}
