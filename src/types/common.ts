// Common enums and shared types

/** 方案/任务状态 */
export enum PlanStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export const PlanStatusMap: Record<string, string> = {
  draft: '草稿',
  pending: '待审批',
  approved: '已批准',
  rejected: '已驳回',
  in_progress: '执行中',
  completed: '已完成',
  cancelled: '已取消',
}

export const PlanStatusColor: Record<string, string> = {
  draft: '#909399',
  pending: '#E67E22',
  approved: '#2E7D32',
  rejected: '#C0392B',
  in_progress: '#409EFF',
  completed: '#2E7D32',
  cancelled: '#909399',
}

/** 优先级 */
export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

export const PriorityMap: Record<string, string> = {
  low: '低',
  medium: '中',
  high: '高',
  critical: '紧急',
}

export const PriorityColor: Record<string, string> = {
  low: '#909399',
  medium: '#409EFF',
  high: '#E67E22',
  critical: '#C0392B',
}

/** 装备状态 */
export enum EquipmentStatus {
  NORMAL = 'normal',
  WARNING = 'warning',
  FAULT = 'fault',
  MAINTENANCE = 'maintenance',
  RETIRED = 'retired',
}

export const EquipmentStatusMap: Record<string, string> = {
  normal: '正常',
  warning: '注意',
  fault: '故障',
  maintenance: '维修中',
  retired: '退役',
}

export const EquipmentStatusColor: Record<string, string> = {
  normal: '#2E7D32',
  warning: '#E67E22',
  fault: '#C0392B',
  maintenance: '#409EFF',
  retired: '#909399',
}

/** 任务状态 */
export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  REVIEW = 'review',
  COMPLETED = 'completed',
}

export const TaskStatusMap: Record<string, string> = {
  todo: '待办',
  in_progress: '进行中',
  review: '待审核',
  completed: '已完成',
}

export const TaskStatusColor: Record<string, string> = {
  todo: '#909399',
  in_progress: '#409EFF',
  review: '#E67E22',
  completed: '#2E7D32',
}

/** 人员状态 */
export enum PersonnelStatus {
  AVAILABLE = 'available',
  ASSIGNED = 'assigned',
  LEAVE = 'leave',
  UNAVAILABLE = 'unavailable',
}

export const PersonnelStatusMap: Record<string, string> = {
  available: '在岗',
  assigned: '已分配',
  leave: '休假',
  unavailable: '不可用',
}

/** 备件状态 */
export enum PartStatus {
  IN_STOCK = 'in_stock',
  LOW = 'low',
  OUT_OF_STOCK = 'out_of_stock',
}

export const PartStatusMap: Record<string, string> = {
  in_stock: '充足',
  low: '偏低',
  out_of_stock: '缺货',
}

/** 工具状态 */
export enum ToolStatus {
  AVAILABLE = 'available',
  IN_USE = 'in_use',
  MAINTENANCE = 'maintenance',
  RETIRED = 'retired',
}

export const ToolStatusMap: Record<string, string> = {
  available: '可用',
  in_use: '使用中',
  maintenance: '保养中',
  retired: '已报废',
}

/** 分页 */
export interface PaginationParams {
  page: number
  pageSize: number
  total?: number
}

/** 搜索筛选 */
export interface SearchFilter {
  keyword?: string
  status?: string
  category?: string
  dateRange?: [string, string]
  [key: string]: any
}

/** API 响应包装 */
export interface ApiResponse<T> {
  code: number
  data: T
  message: string
  total?: number
}

/** 下拉选项 */
export interface OptionItem {
  label: string
  value: string | number
  children?: OptionItem[]
}
