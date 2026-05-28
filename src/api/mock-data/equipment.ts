import type { Equipment, HealthRecord, FaultRecord, FaultPrediction } from '@/types'
import { EquipmentStatus } from '@/types'
import { generateId, generateFaultCode } from '@/utils/helpers'
import dayjs from 'dayjs'

function param(name: string, unit: string, min: number, max: number, current: number) {
  return { name, value: current, unit, thresholdMin: min, thresholdMax: max, normalRange: `${min}-${max}${unit}` }
}

export const MAIN_EQUIPMENT_ID = 'eq-main-001'

export const mainEquipment: Equipment = {
  id: MAIN_EQUIPMENT_ID,
  name: 'XX型相控阵雷达',
  model: 'KLJ-7A',
  serialNumber: 'R2023-A001',
  category: '雷达系统',
  subCategory: '火控雷达',
  location: '1号阵地',
  unit: '维修保障分队',
  status: EquipmentStatus.NORMAL,
  healthScore: 87,
  installDate: '2023-03-15',
  lastMaintenanceDate: '2026-04-10',
  nextMaintenanceDate: '2026-07-10',
  serviceLife: 15,
  usageHours: 12450,
  manufacturer: '中电科14所',
  parameters: [
    param('发射功率', 'kW', 5, 12, 8.5),
    param('接收灵敏度', 'dBm', -120, -80, -105),
    param('工作温度', '°C', -20, 55, 32),
    param('驻波比', '', 1, 2, 1.3),
    param('噪声系数', 'dB', 2, 5, 3.2),
    param('天线增益', 'dBi', 35, 45, 41),
  ],
  description: '用于目标搜索与跟踪的相控阵雷达系统，具备多目标跟踪能力，可全天候工作。',
  createdAt: '2023-03-15',
  updatedAt: '2026-04-10',
}

export const seedHealthRecords: HealthRecord[] = Array.from({ length: 30 }, (_, i) => ({
  id: generateId(),
  equipmentId: MAIN_EQUIPMENT_ID,
  equipmentName: mainEquipment.name,
  timestamp: dayjs().subtract(30 - i, 'day').format('YYYY-MM-DD HH:mm:ss'),
  metrics: [
    { name: '发射功率', value: 7.5 + Math.random() * 3, unit: 'kW', status: 'normal' as const, thresholdMin: 5, thresholdMax: 12 },
    { name: '接收灵敏度', value: -(95 + Math.random() * 25), unit: 'dBm', status: 'normal' as const, thresholdMin: -120, thresholdMax: -80 },
    { name: '工作温度', value: 25 + Math.random() * 20, unit: '°C', status: 'normal' as const, thresholdMin: -20, thresholdMax: 55 },
    { name: '驻波比', value: 1.1 + Math.random() * 0.6, unit: '', status: 'normal' as const, thresholdMin: 1, thresholdMax: 2 },
  ],
  overallScore: 80 + Math.floor(Math.random() * 20),
  level: 'good' as const,
  notes: '',
}))

export const seedFaultRecords: FaultRecord[] = [
  { id: generateId(), equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name, faultCode: generateFaultCode(), faultType: 'T/R组件异常', description: '第3通道T/R组件输出功率下降30%', severity: 'critical', detectedAt: '2026-03-10 07:00', resolvedAt: '2026-03-14 18:00', rootCause: '组件老化导致性能衰减', resolution: '更换故障T/R组件，重新校准', responsiblePerson: '陈志远', downtime: 83 },
  { id: generateId(), equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name, faultCode: generateFaultCode(), faultType: '电源模块告警', description: '一次电源输出电压波动超出允许范围', severity: 'major', detectedAt: '2026-02-18 14:30', resolvedAt: '2026-02-19 16:00', rootCause: '电源滤波电容老化', resolution: '更换滤波电容模组', responsiblePerson: '李建国', downtime: 18 },
  { id: generateId(), equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name, faultCode: generateFaultCode(), faultType: '天线驱动异常', description: '天线方位角转动出现卡顿', severity: 'major', detectedAt: '2026-01-25 10:15', resolvedAt: '2026-01-27 11:00', rootCause: '驱动电机轴承磨损', resolution: '更换驱动电机轴承组件', responsiblePerson: '张伟', downtime: 34 },
  { id: generateId(), equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name, faultCode: generateFaultCode(), faultType: '散热系统效率下降', description: '设备内部温度偏高，散热风扇转速不足', severity: 'minor', detectedAt: '2025-12-08 09:00', resolvedAt: '2025-12-09 15:00', rootCause: '散热风道积尘，风扇轴承缺油', resolution: '清洁散热风道，风扇加注润滑油', responsiblePerson: '赵明', downtime: 6 },
  { id: generateId(), equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name, faultCode: generateFaultCode(), faultType: '信号处理板卡故障', description: '信号处理通道2数据异常', severity: 'critical', detectedAt: '2025-10-15 16:45', resolvedAt: '2025-10-20 09:00', rootCause: '板卡FPGA芯片虚焊', resolution: '更换信号处理板卡', responsiblePerson: '陈志远', downtime: 65 },
  { id: generateId(), equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name, faultCode: generateFaultCode(), faultType: '接口接触不良', description: '数据接口偶尔断连', severity: 'minor', detectedAt: '2025-08-22 11:30', resolvedAt: '2025-08-22 16:00', rootCause: '连接器氧化', resolution: '清洁并更换连接器', responsiblePerson: '王强', downtime: 5 },
]

export const seedFaultPredictions: FaultPrediction[] = [
  { id: generateId(), equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name, predictedFaultType: 'T/R组件性能衰减', probability: 0.68, predictedTimeframe: '60天内', confidence: 0.82, contributingFactors: ['累计运行时间超12000小时', '部分组件性能趋势下降', '环境湿度偏高'], recommendedAction: '建议在下个维护周期安排T/R组件全面检测与预防性更换' },
  { id: generateId(), equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name, predictedFaultType: '电源系统效率下降', probability: 0.45, predictedTimeframe: '90天内', confidence: 0.71, contributingFactors: ['电源模块运行时间接近设计寿命', '近期电压波动频次增加'], recommendedAction: '建议加强电源参数监测，准备备件' },
]
