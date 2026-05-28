import type { MaintenancePlan, PlanTemplate, ApprovalRecord } from '@/types'
import { PlanStatus, Priority } from '@/types'
import { generateId, generatePlanNumber } from '@/utils/helpers'
import { MAIN_EQUIPMENT_ID, mainEquipment } from './equipment'
import dayjs from 'dayjs'

export const seedTemplates: PlanTemplate[] = [
  {
    id: 'tpl-001', name: '雷达月维护标准模板', description: '适用于相控阵雷达的月度预防性维护', equipmentCategory: '雷达系统', planType: 'preventive',
    steps: [
      { stepNumber: 1, title: '外观检查', description: '检查天线罩、机柜外观有无损坏、腐蚀', duration: 30, requiredSkills: ['电子维修'], requiredTools: ['手电筒', '检查镜'], safetyNotes: ['注意高压区域'] },
      { stepNumber: 2, title: '电源系统检查', description: '测量各电源模块输出电压，检查滤波电容状态', duration: 45, requiredSkills: ['电气维修'], requiredTools: ['万用表', '示波器'], safetyNotes: ['断电操作', '放电后再接触'] },
      { stepNumber: 3, title: 'T/R组件测试', description: '对各通道T/R组件进行收发性能测试', duration: 60, requiredSkills: ['雷达维修'], requiredTools: ['矢量网络分析仪', '功率计'], safetyNotes: ['测试前确认天线方向安全'] },
      { stepNumber: 4, title: '散热系统维护', description: '清洁散热风道，检查风扇运转情况', duration: 30, requiredSkills: ['机械维修'], requiredTools: ['压缩空气', '清洁剂'], safetyNotes: ['停机冷却后操作'] },
      { stepNumber: 5, title: '系统校准', description: '对接收通道进行幅相校准', duration: 45, requiredSkills: ['雷达维修'], requiredTools: ['校准信号源'], safetyNotes: [] },
    ],
    requiredResources: [
      { resourceType: 'personnel', resourceId: '', resourceName: '雷达维修技师', quantity: 2 },
      { resourceType: 'spare_part', resourceId: '', resourceName: '滤波电容', quantity: 2 },
      { resourceType: 'tool', resourceId: '', resourceName: '矢量网络分析仪', quantity: 1 },
    ],
    estimatedDuration: 210, version: '1.0', createdAt: '2026-01-10', updatedAt: '2026-01-10',
  },
  {
    id: 'tpl-002', name: '雷达季维护标准模板', description: '适用于相控阵雷达的季度全面维护', equipmentCategory: '雷达系统', planType: 'preventive',
    steps: [
      { stepNumber: 1, title: '全面外观与结构检查', description: '检查天线阵面、伺服机构、机柜结构完整性', duration: 45, requiredSkills: ['电子维修', '机械维修'], requiredTools: ['力矩扳手', '水平仪'], safetyNotes: ['高空作业需系安全带'] },
      { stepNumber: 2, title: '电源系统深度检测', description: '全面检测一次电源、二次电源各模块性能', duration: 60, requiredSkills: ['电气维修'], requiredTools: ['万用表', '示波器', '电子负载'], safetyNotes: ['断电操作'] },
      { stepNumber: 3, title: 'T/R组件全面测试', description: '对所有通道T/R组件逐项测试发射功率、接收增益、相位一致性', duration: 120, requiredSkills: ['雷达维修'], requiredTools: ['矢量网络分析仪', '功率计', '频谱仪'], safetyNotes: ['注意辐射安全'] },
      { stepNumber: 4, title: '信号处理系统检查', description: '检测信号处理板卡、数据接口性能', duration: 60, requiredSkills: ['电子维修'], requiredTools: ['示波器', '逻辑分析仪'], safetyNotes: [] },
      { stepNumber: 5, title: '冷却系统深度维护', description: '清理散热器、检查冷却管路、更换滤网', duration: 45, requiredSkills: ['机械维修'], requiredTools: ['压缩空气', '真空吸尘器'], safetyNotes: [] },
      { stepNumber: 6, title: '天线伺服系统检查', description: '检查驱动电机、传动机构、编码器', duration: 60, requiredSkills: ['机械维修', '电气维修'], requiredTools: ['示波器', '力矩扳手'], safetyNotes: ['手动模式操作'] },
      { stepNumber: 7, title: '系统综合校准', description: '进行全面的幅相校准、波束指向校准', duration: 90, requiredSkills: ['雷达维修'], requiredTools: ['校准信号源', '标校天线'], safetyNotes: [] },
    ],
    requiredResources: [
      { resourceType: 'personnel', resourceId: '', resourceName: '雷达维修技师', quantity: 3 },
      { resourceType: 'spare_part', resourceId: '', resourceName: '空气滤网', quantity: 4 },
      { resourceType: 'tool', resourceId: '', resourceName: '矢量网络分析仪', quantity: 1 },
      { resourceType: 'tool', resourceId: '', resourceName: '频谱仪', quantity: 1 },
    ],
    estimatedDuration: 480, version: '1.0', createdAt: '2026-01-10', updatedAt: '2026-01-10',
  },
  {
    id: 'tpl-003', name: 'T/R组件更换模板', description: '适用于T/R组件故障的修复性维修', equipmentCategory: '雷达系统', planType: 'corrective',
    steps: [
      { stepNumber: 1, title: '故障定位', description: '通过BITE自检和仪表测量定位故障T/R组件', duration: 30, requiredSkills: ['雷达维修'], requiredTools: ['矢量网络分析仪'], safetyNotes: ['记录故障现象'] },
      { stepNumber: 2, title: '组件拆卸', description: '按操作规程拆卸故障T/R组件', duration: 45, requiredSkills: ['电子维修', '机械维修'], requiredTools: ['防静电手环', '专用拆装工具'], safetyNotes: ['必须佩戴防静电手环', '断电操作'] },
      { stepNumber: 3, title: '新组件安装', description: '安装新T/R组件，确保连接可靠', duration: 45, requiredSkills: ['电子维修', '机械维修'], requiredTools: ['防静电手环', '专用拆装工具', '力矩扳手'], safetyNotes: ['检查接口对准', '按力矩要求紧固'] },
      { stepNumber: 4, title: '性能验证', description: '测试新组件的发射功率、接收增益、相位', duration: 60, requiredSkills: ['雷达维修'], requiredTools: ['矢量网络分析仪', '功率计'], safetyNotes: ['辐射安全'] },
      { stepNumber: 5, title: '系统校准', description: '对新组件所在通道进行幅相校准', duration: 30, requiredSkills: ['雷达维修'], requiredTools: ['校准信号源'], safetyNotes: [] },
    ],
    requiredResources: [
      { resourceType: 'personnel', resourceId: '', resourceName: '雷达维修技师', quantity: 2 },
      { resourceType: 'spare_part', resourceId: '', resourceName: 'T/R组件', quantity: 1 },
      { resourceType: 'tool', resourceId: '', resourceName: '专用拆装工具', quantity: 1 },
    ],
    estimatedDuration: 210, version: '1.0', createdAt: '2026-02-15', updatedAt: '2026-02-15',
  },
]

export const seedPlans: MaintenancePlan[] = [
  {
    id: 'plan-001', title: 'XX型相控阵雷达2026年7月月度维护', planNumber: generatePlanNumber(),
    equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    planType: 'preventive', priority: Priority.MEDIUM, status: PlanStatus.APPROVED,
    description: '按月度维护计划对雷达进行例行检查和保养', objectives: ['确保雷达系统正常运行', '发现潜在隐患', '保持设备良好状态'],
    steps: seedTemplates[0].steps,
    requiredResources: seedTemplates[0].requiredResources,
    estimatedDuration: 210, estimatedCost: 5000,
    startDate: '2026-07-01', endDate: '2026-07-01', templateId: 'tpl-001', attachments: [],
    approval: {
      status: 'approved', reviewerId: 'person-005', reviewerName: '刘部长',
      comment: '方案合理，按计划执行', reviewedAt: '2026-05-05',
      history: [
        { id: generateId(), planId: 'plan-001', planTitle: 'XX型相控阵雷达2026年7月月度维护', reviewer: '陈志远', action: 'submitted', comment: '提交审批', timestamp: '2026-05-01 09:00' },
        { id: generateId(), planId: 'plan-001', planTitle: 'XX型相控阵雷达2026年7月月度维护', reviewer: '刘部长', action: 'approved', comment: '方案合理，按计划执行', timestamp: '2026-05-05 14:30' },
      ],
    },
    createdBy: '陈志远', createdAt: '2026-05-01 09:00', updatedAt: '2026-05-05 14:30',
  },
  {
    id: 'plan-002', title: '电源模块滤波电容更换', planNumber: generatePlanNumber(),
    equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    planType: 'corrective', priority: Priority.HIGH, status: PlanStatus.IN_PROGRESS,
    description: '更换老化的一次电源滤波电容模组，恢复电源稳定性', objectives: ['更换故障电容模组', '验证电源输出稳定性'],
    steps: [
      { stepNumber: 1, title: '故障确认', description: '测量电源输出纹波，确认滤波电容老化程度', duration: 20, requiredSkills: ['电气维修'], requiredTools: ['示波器', '万用表'], safetyNotes: ['高压警告'] },
      { stepNumber: 2, title: '电容更换', description: '断电后更换滤波电容模组', duration: 60, requiredSkills: ['电气维修'], requiredTools: ['电烙铁', '防静电手环'], safetyNotes: ['断电放电', '防止短路'] },
      { stepNumber: 3, title: '上电测试', description: '恢复供电，测量输出电压和纹波', duration: 30, requiredSkills: ['电气维修'], requiredTools: ['示波器', '万用表'], safetyNotes: ['逐步上电'] },
    ],
    requiredResources: [
      { resourceType: 'personnel', resourceId: 'person-002', resourceName: '李建国', quantity: 1 },
      { resourceType: 'spare_part', resourceId: 'part-003', resourceName: '滤波电容模组', quantity: 2 },
      { resourceType: 'tool', resourceId: 'tool-001', resourceName: '数字万用表', quantity: 1 },
    ],
    estimatedDuration: 110, estimatedCost: 2000,
    startDate: '2026-05-10', endDate: '2026-05-10', templateId: '', attachments: [],
    approval: {
      status: 'approved', reviewerId: 'person-005', reviewerName: '刘部长',
      comment: '同意，注意安全操作', reviewedAt: '2026-05-08',
      history: [
        { id: generateId(), planId: 'plan-002', planTitle: '电源模块滤波电容更换', reviewer: '李建国', action: 'submitted', comment: '提交审批', timestamp: '2026-05-07 10:00' },
        { id: generateId(), planId: 'plan-002', planTitle: '电源模块滤波电容更换', reviewer: '刘部长', action: 'approved', comment: '同意，注意安全操作', timestamp: '2026-05-08 15:00' },
      ],
    },
    createdBy: '李建国', createdAt: '2026-05-07 10:00', updatedAt: '2026-05-08 15:00',
  },
  {
    id: 'plan-003', title: '天线伺服系统驱动电机维护', planNumber: generatePlanNumber(),
    equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    planType: 'condition-based', priority: Priority.MEDIUM, status: PlanStatus.DRAFT,
    description: '根据健康监测数据，天线驱动电机轴承磨损趋势上升，需安排预防性维护', objectives: ['检查驱动电机轴承状态', '更换润滑脂', '测量电机运行电流'],
    steps: [
      { stepNumber: 1, title: '电机状态检测', description: '测量电机运行电流、振动、温度', duration: 30, requiredSkills: ['电气维修', '机械维修'], requiredTools: ['钳形表', '测振仪', '红外测温仪'], safetyNotes: ['手动模式操作天线'] },
      { stepNumber: 2, title: '轴承检查与润滑', description: '检查轴承磨损情况，更换润滑脂', duration: 60, requiredSkills: ['机械维修'], requiredTools: ['注脂枪', '塞尺'], safetyNotes: [] },
      { stepNumber: 3, title: '运转测试', description: '恢复驱动，测试天线各方向运转', duration: 30, requiredSkills: ['电气维修'], requiredTools: ['钳形表'], safetyNotes: ['注意天线运动范围'] },
    ],
    requiredResources: [
      { resourceType: 'personnel', resourceId: '', resourceName: '机械维修技师', quantity: 1 },
      { resourceType: 'spare_part', resourceId: '', resourceName: '高温润滑脂', quantity: 1 },
      { resourceType: 'tool', resourceId: '', resourceName: '测振仪', quantity: 1 },
    ],
    estimatedDuration: 120, estimatedCost: 1500,
    startDate: '2026-05-20', endDate: '2026-05-20', templateId: '', attachments: [],
    approval: { status: 'pending', reviewerId: '', reviewerName: '', comment: '', reviewedAt: '', history: [] },
    createdBy: '张伟', createdAt: '2026-05-11 08:30', updatedAt: '2026-05-11 08:30',
  },
  {
    id: 'plan-004', title: 'XX型相控阵雷达2026年4月季度维护', planNumber: 'WX-202604-0001',
    equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    planType: 'preventive', priority: Priority.HIGH, status: PlanStatus.COMPLETED,
    description: '按季度维护计划完成全面检查和保养', objectives: ['完成季度全面维护', '发现并处理T/R组件异常'],
    steps: seedTemplates[1].steps,
    requiredResources: seedTemplates[1].requiredResources,
    estimatedDuration: 480, estimatedCost: 12000,
    startDate: '2026-04-05', endDate: '2026-04-06', templateId: 'tpl-002', attachments: [],
    approval: {
      status: 'approved', reviewerId: 'person-005', reviewerName: '刘部长',
      comment: '已批准执行', reviewedAt: '2026-03-25',
      history: [
        { id: generateId(), planId: 'plan-004', planTitle: 'XX型相控阵雷达2026年4月季度维护', reviewer: '陈志远', action: 'submitted', comment: '提交审批', timestamp: '2026-03-20 09:00' },
        { id: generateId(), planId: 'plan-004', planTitle: 'XX型相控阵雷达2026年4月季度维护', reviewer: '刘部长', action: 'approved', comment: '已批准执行', timestamp: '2026-03-25 16:00' },
      ],
    },
    createdBy: '陈志远', createdAt: '2026-03-20 09:00', updatedAt: '2026-04-06 17:00',
  },
  {
    id: 'plan-005', title: '信号处理板卡故障修复方案', planNumber: 'WX-202510-0003',
    equipmentId: MAIN_EQUIPMENT_ID, equipmentName: mainEquipment.name,
    planType: 'corrective', priority: Priority.CRITICAL, status: PlanStatus.COMPLETED,
    description: '信号处理通道2数据异常，需更换信号处理板卡', objectives: ['更换故障板卡', '恢复信号处理功能', '验证系统性能'],
    steps: [
      { stepNumber: 1, title: '故障定位确认', description: '利用BITE和仪表确认故障板卡位置', duration: 30, requiredSkills: ['电子维修'], requiredTools: ['示波器', '逻辑分析仪'], safetyNotes: ['记录故障现象'] },
      { stepNumber: 2, title: '板卡更换', description: '更换信号处理板卡', duration: 60, requiredSkills: ['电子维修'], requiredTools: ['防静电手环', '防静电工作台'], safetyNotes: ['断电操作', '防静电'] },
      { stepNumber: 3, title: '系统恢复与验证', description: '上电加载配置，运行诊断程序', duration: 90, requiredSkills: ['雷达维修'], requiredTools: ['矢量网络分析仪'], safetyNotes: [] },
    ],
    requiredResources: [
      { resourceType: 'personnel', resourceId: 'person-001', resourceName: '陈志远', quantity: 2 },
      { resourceType: 'spare_part', resourceId: 'part-007', resourceName: '信号处理板卡', quantity: 1 },
      { resourceType: 'tool', resourceId: 'tool-004', resourceName: '逻辑分析仪', quantity: 1 },
    ],
    estimatedDuration: 180, estimatedCost: 8000,
    startDate: '2025-10-16', endDate: '2025-10-20', templateId: '', attachments: [],
    approval: {
      status: 'approved', reviewerId: 'person-005', reviewerName: '刘部长',
      comment: '紧急处理，批准执行', reviewedAt: '2025-10-15',
      history: [
        { id: generateId(), planId: 'plan-005', planTitle: '信号处理板卡故障修复方案', reviewer: '陈志远', action: 'submitted', comment: '紧急提交审批', timestamp: '2025-10-15 14:00' },
        { id: generateId(), planId: 'plan-005', planTitle: '信号处理板卡故障修复方案', reviewer: '刘部长', action: 'approved', comment: '紧急处理，批准执行', timestamp: '2025-10-15 14:30' },
      ],
    },
    createdBy: '陈志远', createdAt: '2025-10-15 14:00', updatedAt: '2025-10-20 17:00',
  },
]

export const seedApprovalRecords: ApprovalRecord[] = seedPlans
  .filter((p) => p.approval.history.length > 0)
  .flatMap((p) => p.approval.history)
