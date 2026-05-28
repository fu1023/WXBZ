import type { MaintenanceSchedule, MaintenanceTask } from '@/types'
import { Priority, TaskStatus } from '@/types'
import { generateId, generateScheduleNumber } from '@/utils/helpers'
import { MAIN_EQUIPMENT_ID, mainEquipment } from './equipment'
import dayjs from 'dayjs'

const today = dayjs().format('YYYY-MM-DD')

export const seedSchedules: MaintenanceSchedule[] = [
  {
    id: 'sched-001', title: 'XX型相控阵雷达月度维护', scheduleNumber: generateScheduleNumber(),
    planId: 'plan-001', planTitle: 'XX型相控阵雷达2026年7月月度维护',
    equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    type: 'preventive', priority: Priority.MEDIUM, status: 'planned',
    scheduledStart: '2026-07-01', scheduledEnd: '2026-07-01',
    actualStart: '', actualEnd: '',
    assignedPersonnel: ['person-001', 'person-004'], assignedPersonnelNames: ['陈志远', '赵明'],
    assignedTools: ['tool-002', 'tool-006'], assignedToolNames: ['矢量网络分析仪', '功率计'],
    requiredParts: [{ partId: 'part-003', partName: '滤波电容模组', quantity: 2 }],
    estimatedDuration: 210, description: '按计划执行月度预防性维护',
    location: '1号阵地', createdAt: '2026-05-01',
  },
  {
    id: 'sched-002', title: '电源模块滤波电容更换', scheduleNumber: generateScheduleNumber(),
    planId: 'plan-002', planTitle: '电源模块滤波电容更换',
    equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    type: 'corrective', priority: Priority.HIGH, status: 'in_progress',
    scheduledStart: '2026-05-10', scheduledEnd: '2026-05-10',
    actualStart: '2026-05-10 08:30', actualEnd: '',
    assignedPersonnel: ['person-002'], assignedPersonnelNames: ['李建国'],
    assignedTools: ['tool-001', 'tool-003'], assignedToolNames: ['数字万用表', '数字示波器'],
    requiredParts: [{ partId: 'part-003', partName: '滤波电容模组', quantity: 2 }],
    estimatedDuration: 110, description: '更换老化滤波电容，恢复电源稳定性',
    location: '1号阵地', createdAt: '2026-05-07',
  },
  {
    id: 'sched-003', title: '天线伺服系统驱动电机维护', scheduleNumber: generateScheduleNumber(),
    planId: 'plan-003', planTitle: '天线伺服系统驱动电机维护',
    equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    type: 'condition-based', priority: Priority.MEDIUM, status: 'planned',
    scheduledStart: '2026-05-20', scheduledEnd: '2026-05-20',
    actualStart: '', actualEnd: '',
    assignedPersonnel: ['person-003'], assignedPersonnelNames: ['张伟'],
    assignedTools: ['tool-011'], assignedToolNames: ['测振仪'],
    requiredParts: [{ partId: 'part-006', partName: '高温润滑脂', quantity: 1 }],
    estimatedDuration: 120, description: '根据健康监测数据安排预防性维护',
    location: '1号阵地', createdAt: '2026-05-11',
  },
  {
    id: 'sched-004', title: '冷却系统滤网更换', scheduleNumber: generateScheduleNumber(),
    planId: '', planTitle: '',
    equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    type: 'inspection', priority: Priority.LOW, status: 'planned',
    scheduledStart: '2026-06-01', scheduledEnd: '2026-06-01',
    actualStart: '', actualEnd: '',
    assignedPersonnel: ['person-004'], assignedPersonnelNames: ['赵明'],
    assignedTools: [], assignedToolNames: [],
    requiredParts: [{ partId: 'part-010', partName: '空气滤网', quantity: 4 }],
    estimatedDuration: 60, description: '定期更换冷却系统空气滤网',
    location: '1号阵地', createdAt: '2026-05-01',
  },
]

export const seedTasks: MaintenanceTask[] = [
  {
    id: 'task-001', scheduleId: 'sched-002', scheduleTitle: '电源模块滤波电容更换',
    title: '故障确认与测量', description: '测量电源输出纹波，确认滤波电容老化程度', stepNumber: 1,
    status: TaskStatus.COMPLETED, assignee: 'person-002', assigneeName: '李建国',
    priority: Priority.HIGH, estimatedDuration: 20, actualDuration: 25,
    startedAt: '2026-05-10 08:30', completedAt: '2026-05-10 08:55',
    checklist: [
      { id: generateId(), content: '测量一次电源纹波', isCompleted: true, completedAt: '2026-05-10 08:40', completedBy: '李建国' },
      { id: generateId(), content: '确认滤波电容老化程度', isCompleted: true, completedAt: '2026-05-10 08:55', completedBy: '李建国' },
    ],
    notes: '纹波明显超标，确认两组电容需更换', attachments: [],
  },
  {
    id: 'task-002', scheduleId: 'sched-002', scheduleTitle: '电源模块滤波电容更换',
    title: '电容更换操作', description: '断电后更换滤波电容模组', stepNumber: 2,
    status: TaskStatus.IN_PROGRESS, assignee: 'person-002', assigneeName: '李建国',
    priority: Priority.HIGH, estimatedDuration: 60, actualDuration: 0,
    startedAt: '2026-05-10 09:00', completedAt: '',
    checklist: [
      { id: generateId(), content: '断电并验电', isCompleted: true, completedAt: '2026-05-10 09:05', completedBy: '李建国' },
      { id: generateId(), content: '拆除旧电容模组', isCompleted: true, completedAt: '2026-05-10 09:25', completedBy: '李建国' },
      { id: generateId(), content: '安装新电容模组', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '焊接并检查焊点', isCompleted: false, completedAt: '', completedBy: '' },
    ],
    notes: '', attachments: [],
  },
  {
    id: 'task-003', scheduleId: 'sched-002', scheduleTitle: '电源模块滤波电容更换',
    title: '上电测试', description: '恢复供电，测量输出电压和纹波', stepNumber: 3,
    status: TaskStatus.TODO, assignee: 'person-002', assigneeName: '李建国',
    priority: Priority.HIGH, estimatedDuration: 30, actualDuration: 0,
    startedAt: '', completedAt: '',
    checklist: [
      { id: generateId(), content: '逐步上电', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '测量各输出电压', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '测量输出纹波', isCompleted: false, completedAt: '', completedBy: '' },
    ],
    notes: '', attachments: [],
  },
  {
    id: 'task-004', scheduleId: 'sched-001', scheduleTitle: 'XX型相控阵雷达月度维护',
    title: '外观检查', description: '检查天线罩、机柜外观', stepNumber: 1,
    status: TaskStatus.TODO, assignee: 'person-004', assigneeName: '赵明',
    priority: Priority.MEDIUM, estimatedDuration: 30, actualDuration: 0,
    startedAt: '', completedAt: '',
    checklist: [
      { id: generateId(), content: '检查天线罩外观', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '检查机柜门密封', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '检查电缆连接', isCompleted: false, completedAt: '', completedBy: '' },
    ],
    notes: '', attachments: [],
  },
  {
    id: 'task-005', scheduleId: 'sched-001', scheduleTitle: 'XX型相控阵雷达月度维护',
    title: '电源系统检查', description: '测量各电源模块输出电压', stepNumber: 2,
    status: TaskStatus.TODO, assignee: 'person-001', assigneeName: '陈志远',
    priority: Priority.MEDIUM, estimatedDuration: 45, actualDuration: 0,
    startedAt: '', completedAt: '',
    checklist: [
      { id: generateId(), content: '测量一次电源电压', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '测量各二次电源输出', isCompleted: false, completedAt: '', completedBy: '' },
    ],
    notes: '', attachments: [],
  },
  {
    id: 'task-006', scheduleId: 'sched-001', scheduleTitle: 'XX型相控阵雷达月度维护',
    title: 'T/R组件测试', description: '对各通道T/R组件进行收发性能测试', stepNumber: 3,
    status: TaskStatus.TODO, assignee: 'person-001', assigneeName: '陈志远',
    priority: Priority.MEDIUM, estimatedDuration: 60, actualDuration: 0,
    startedAt: '', completedAt: '',
    checklist: [
      { id: generateId(), content: '测试各通道发射功率', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '测试各通道接收增益', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '检查相位一致性', isCompleted: false, completedAt: '', completedBy: '' },
    ],
    notes: '', attachments: [],
  },
  {
    id: 'task-007', scheduleId: 'sched-003', scheduleTitle: '天线伺服系统驱动电机维护',
    title: '电机状态检测', description: '测量电机运行电流、振动、温度', stepNumber: 1,
    status: TaskStatus.TODO, assignee: 'person-003', assigneeName: '张伟',
    priority: Priority.MEDIUM, estimatedDuration: 30, actualDuration: 0,
    startedAt: '', completedAt: '',
    checklist: [
      { id: generateId(), content: '测量电机运行电流', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '测量振动值', isCompleted: false, completedAt: '', completedBy: '' },
    ],
    notes: '', attachments: [],
  },
  {
    id: 'task-008', scheduleId: 'sched-003', scheduleTitle: '天线伺服系统驱动电机维护',
    title: '轴承检查与润滑', description: '检查轴承磨损，更换润滑脂', stepNumber: 2,
    status: TaskStatus.TODO, assignee: 'person-003', assigneeName: '张伟',
    priority: Priority.MEDIUM, estimatedDuration: 60, actualDuration: 0,
    startedAt: '', completedAt: '',
    checklist: [
      { id: generateId(), content: '检查轴承间隙', isCompleted: false, completedAt: '', completedBy: '' },
      { id: generateId(), content: '更换高温润滑脂', isCompleted: false, completedAt: '', completedBy: '' },
    ],
    notes: '', attachments: [],
  },
]
