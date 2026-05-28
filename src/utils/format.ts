import dayjs from 'dayjs'

export function formatDate(date: string | Date, fmt = 'YYYY-MM-DD'): string {
  if (!date) return '--'
  return dayjs(date).format(fmt)
}

export function formatDateTime(date: string | Date): string {
  if (!date) return '--'
  return dayjs(date).format('YYYY-MM-DD HH:mm')
}

export function formatCurrency(value: number): string {
  return `¥${value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function formatNumber(value: number): string {
  return value.toLocaleString('zh-CN')
}

export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}分钟`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}小时${m}分钟` : `${h}小时`
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function daysBetween(start: string, end: string): number {
  return dayjs(end).diff(dayjs(start), 'day')
}

export function isOverdue(date: string): boolean {
  return dayjs(date).isBefore(dayjs(), 'day')
}

export function daysFromNow(date: string): number {
  return dayjs(date).diff(dayjs(), 'day')
}
