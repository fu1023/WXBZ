import { nanoid } from 'nanoid'

export function generateId(): string {
  return nanoid(12)
}

export function generatePlanNumber(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const seq = String(Math.floor(Math.random() * 9999)).padStart(4, '0')
  return `WX-${y}${m}-${seq}`
}

export function generateScheduleNumber(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const seq = String(Math.floor(Math.random() * 99)).padStart(2, '0')
  return `JH-${y}${m}${d}-${seq}`
}

export function generateSOPCode(): string {
  const seq = String(Math.floor(Math.random() * 999)).padStart(3, '0')
  return `SOP-${seq}`
}

export function generateFaultCode(): string {
  const seq = String(Math.floor(Math.random() * 9999)).padStart(4, '0')
  return `F${seq}`
}

export function generateCourseCode(): string {
  const seq = String(Math.floor(Math.random() * 99)).padStart(2, '0')
  return `KC-${seq}`
}

export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj))
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
