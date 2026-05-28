import type { OptionItem } from '@/types'

export const EQUIPMENT_CATEGORIES: OptionItem[] = [
  { label: '雷达系统', value: '雷达系统' },
  { label: '通信设备', value: '通信设备' },
  { label: '装甲车辆', value: '装甲车辆' },
  { label: '导弹系统', value: '导弹系统' },
  { label: '电子对抗', value: '电子对抗' },
  { label: '保障装备', value: '保障装备' },
]

export const PERSONNEL_SPECIALTIES: OptionItem[] = [
  { label: '电子维修', value: '电子维修' },
  { label: '机械维修', value: '机械维修' },
  { label: '电气维修', value: '电气维修' },
  { label: '液压维修', value: '液压维修' },
  { label: '通信维修', value: '通信维修' },
  { label: '雷达维修', value: '雷达维修' },
  { label: '火控维修', value: '火控维修' },
  { label: '综合保障', value: '综合保障' },
]

export const SPARE_PART_CATEGORIES: OptionItem[] = [
  { label: '电子元器件', value: '电子元器件' },
  { label: '机械零件', value: '机械零件' },
  { label: '液压元件', value: '液压元件' },
  { label: '电气元件', value: '电气元件' },
  { label: '密封件', value: '密封件' },
  { label: '紧固件', value: '紧固件' },
  { label: '消耗品', value: '消耗品' },
  { label: '专用件', value: '专用件' },
]

export const TOOL_TYPES: OptionItem[] = [
  { label: '测量工具', value: '测量' },
  { label: '维修工具', value: '维修' },
  { label: '检测设备', value: '检测' },
  { label: '专用工具', value: '专用' },
  { label: '电动工具', value: '电动' },
]

export const RANK_OPTIONS: OptionItem[] = [
  { label: '高级工程师', value: '高级工程师' },
  { label: '工程师', value: '工程师' },
  { label: '助理工程师', value: '助理工程师' },
  { label: '技术员', value: '技术员' },
  { label: '技师', value: '技师' },
  { label: '高级技师', value: '高级技师' },
]

export const MAINTENANCE_TYPES: OptionItem[] = [
  { label: '预防性维修', value: 'preventive' },
  { label: '修复性维修', value: 'corrective' },
  { label: '状态维修', value: 'condition-based' },
  { label: '大修', value: 'overhaul' },
]

export const SCHEDULE_TYPES: OptionItem[] = [
  { label: '预防性维修', value: 'preventive' },
  { label: '修复性维修', value: 'corrective' },
  { label: '检查', value: 'inspection' },
  { label: '大修', value: 'overhaul' },
]

export const COURSE_CATEGORIES: OptionItem[] = [
  { label: '理论培训', value: 'theory' },
  { label: '实操培训', value: 'practical' },
  { label: '模拟训练', value: 'simulation' },
  { label: '综合培训', value: 'combined' },
]

export const HEALTH_METRIC_NAMES = ['振动', '温度', '压力', '电流', '电压', '转速', '油位', '噪声']
