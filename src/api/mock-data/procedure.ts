import type { SOP, SafetyChecklist, InspectionLog } from '@/types'
import { generateId, generateSOPCode } from '@/utils/helpers'

export const seedSOPs: SOP[] = [
  {
    id: 'sop-001', title: 'T/R组件更换标准操作流程', code: generateSOPCode(),
    equipmentType: '雷达系统', category: '修复性维修',
    description: '本SOP规定了相控阵雷达T/R组件更换的标准操作步骤和安全注意事项',
    version: '2.1', status: 'published',
    steps: [
      { id: generateId(), stepNumber: 1, title: '准备工作', description: '1. 确认故障T/R组件位置和编号\n2. 准备所需工具和备件\n3. 佩戴防静电手环\n4. 在维修记录本上登记', imageUrls: [], duration: 15, requiredTools: ['防静电手环', '防静电工作台'], safetyNotes: ['进入维修区域需穿防静电服'], warningLevel: 'none' },
      { id: generateId(), stepNumber: 2, title: '断电与隔离', description: '1. 按操作规程关闭雷达发射机\n2. 断开天线阵面电源\n3. 确认电源指示灯熄灭\n4. 在电源开关处挂"正在维修"警示牌', imageUrls: [], duration: 10, requiredTools: [], safetyNotes: ['必须双人确认断电', '电容放电需等待5分钟'], warningLevel: 'danger' },
      { id: generateId(), stepNumber: 3, title: '拆卸故障组件', description: '1. 使用专用工具松开T/R组件固定螺钉\n2. 小心拔出RF连接器和控制接口\n3. 将拆下的组件放置在防静电垫上\n4. 检查接口有无损坏', imageUrls: [], duration: 20, requiredTools: ['专用拆装工具套装', '力矩扳手'], safetyNotes: ['轻拿轻放，避免碰撞', '接口需标记对应位置'], warningLevel: 'warning' },
      { id: generateId(), stepNumber: 4, title: '安装新组件', description: '1. 从防静电包装中取出新T/R组件\n2. 检查新组件外观和接口\n3. 对准安装位置，连接RF接口和控制接口\n4. 使用力矩扳手按规定力矩紧固螺钉', imageUrls: [], duration: 25, requiredTools: ['专用拆装工具套装', '力矩扳手'], safetyNotes: ['注意接口对准，不可强行插入', '螺钉力矩为2.5N·m'], warningLevel: 'warning' },
      { id: generateId(), stepNumber: 5, title: '性能测试', description: '1. 恢复供电\n2. 运行BITE自检程序\n3. 使用矢量网络分析仪测量新组件的S参数\n4. 使用功率计测量发射功率\n5. 确认所有参数符合技术指标', imageUrls: [], duration: 30, requiredTools: ['矢量网络分析仪', '功率计'], safetyNotes: ['测试时确认天线前方无人'], warningLevel: 'danger' },
      { id: generateId(), stepNumber: 6, title: '系统校准与恢复', description: '1. 对新组件通道进行幅相校准\n2. 运行全系统诊断\n3. 确认雷达恢复正常工作状态\n4. 清理工作现场\n5. 填写维修记录', imageUrls: [], duration: 30, requiredTools: ['校准信号源'], safetyNotes: [], warningLevel: 'none' },
    ],
    safetyChecklist: [
      { id: generateId(), category: '安全准备', content: '确认已穿戴防静电服和防静电手环', isRequired: true, order: 1 },
      { id: generateId(), category: '安全准备', content: '确认维修区域无无关人员', isRequired: true, order: 2 },
      { id: generateId(), category: '工具检查', content: '确认专用拆装工具完好可用', isRequired: true, order: 3 },
      { id: generateId(), category: '操作确认', content: '确认已双人核实断电并挂牌', isRequired: true, order: 4 },
      { id: generateId(), category: '操作确认', content: '确认电容已充分放电', isRequired: true, order: 5 },
      { id: generateId(), category: '工具检查', content: '确认矢量网络分析仪在校准有效期内', isRequired: true, order: 6 },
    ],
    attachments: ['T/R组件数据手册.pdf', '力矩对照表.pdf'],
    prerequisites: ['需持有雷达维修高级资质', '需完成T/R组件更换培训课程'],
    estimatedDuration: 130, difficulty: 'advanced',
    author: '陈志远', createdAt: '2025-06-15', updatedAt: '2026-03-20', publishedAt: '2026-03-20',
  },
  {
    id: 'sop-002', title: '雷达月度预防性维护标准操作流程', code: generateSOPCode(),
    equipmentType: '雷达系统', category: '预防性维修',
    description: '本SOP规定了相控阵雷达月度预防性维护的标准操作步骤',
    version: '1.5', status: 'published',
    steps: [
      { id: generateId(), stepNumber: 1, title: '外观与结构检查', description: '1. 检查天线罩外观有无破损、腐蚀\n2. 检查机柜门密封条是否完好\n3. 检查各指示灯、显示屏是否正常\n4. 检查电缆连接是否牢固', imageUrls: [], duration: 20, requiredTools: ['手电筒'], safetyNotes: [], warningLevel: 'none' },
      { id: generateId(), stepNumber: 2, title: '电源系统检测', description: '1. 测量一次电源输入电压\n2. 测量各二次电源模块输出电压\n3. 检查电源纹波是否在允许范围\n4. 记录各测量值', imageUrls: [], duration: 40, requiredTools: ['数字万用表', '数字示波器'], safetyNotes: ['高压区域注意安全'], warningLevel: 'caution' },
      { id: generateId(), stepNumber: 3, title: '散热系统检查', description: '1. 检查散热风扇运转是否正常\n2. 清洁进风口滤网\n3. 测量关键部位温度\n4. 检查冷却风道是否畅通', imageUrls: [], duration: 30, requiredTools: ['红外测温仪', '压缩空气'], safetyNotes: ['停机冷却后操作'], warningLevel: 'caution' },
      { id: generateId(), stepNumber: 4, title: 'BITE自检与记录', description: '1. 运行系统BITE自检程序\n2. 记录自检结果\n3. 对有告警的项目进行复查\n4. 生成月度健康报告', imageUrls: [], duration: 30, requiredTools: [], safetyNotes: [], warningLevel: 'none' },
    ],
    safetyChecklist: [
      { id: generateId(), category: '安全准备', content: '确认维修工具齐全且状态良好', isRequired: true, order: 1 },
      { id: generateId(), category: '环境检查', content: '确认工作区域照明充足', isRequired: true, order: 2 },
      { id: generateId(), category: '操作确认', content: '确认高压区域警示标识清晰', isRequired: true, order: 3 },
      { id: generateId(), category: '操作确认', content: '完成所有测量值记录', isRequired: true, order: 4 },
    ],
    attachments: ['月度维护检查表.xlsx'],
    prerequisites: ['需持有雷达维修中级以上资质'],
    estimatedDuration: 120, difficulty: 'intermediate',
    author: '陈志远', createdAt: '2025-03-01', updatedAt: '2026-01-15', publishedAt: '2026-01-15',
  },
  {
    id: 'sop-003', title: '电源模块更换标准操作流程', code: generateSOPCode(),
    equipmentType: '雷达系统', category: '修复性维修',
    description: '本SOP规定了相控阵雷达电源模块更换的标准操作步骤',
    version: '1.2', status: 'published',
    steps: [
      { id: generateId(), stepNumber: 1, title: '故障确认', description: '1. 确认电源模块故障现象和告警代码\n2. 测量输入输出电压，确认故障\n3. 准备替换电源模块', imageUrls: [], duration: 15, requiredTools: ['数字万用表'], safetyNotes: ['高压危险'], warningLevel: 'danger' },
      { id: generateId(), stepNumber: 2, title: '断电隔离', description: '1. 关闭上级电源开关\n2. 断开电源模块输入输出连接器\n3. 等待电容放电（至少5分钟）\n4. 验电确认无残留电压', imageUrls: [], duration: 15, requiredTools: ['数字万用表'], safetyNotes: ['必须验电', '双人操作'], warningLevel: 'danger' },
      { id: generateId(), stepNumber: 3, title: '模块更换', description: '1. 拆除故障电源模块固定螺钉\n2. 小心取出故障模块\n3. 安装新电源模块\n4. 紧固固定螺钉\n5. 连接输入输出接口', imageUrls: [], duration: 30, requiredTools: ['力矩扳手'], safetyNotes: ['注意模块方向', '接口对准后再插拔'], warningLevel: 'warning' },
      { id: generateId(), stepNumber: 4, title: '上电测试', description: '1. 恢复上级电源\n2. 测量电源模块输出电压\n3. 检查电压纹波\n4. 带载运行30分钟观察稳定性', imageUrls: [], duration: 50, requiredTools: ['数字万用表', '数字示波器'], safetyNotes: ['逐步上电', '监测温度变化'], warningLevel: 'warning' },
    ],
    safetyChecklist: [
      { id: generateId(), category: '安全准备', content: '确认绝缘手套和绝缘鞋穿戴齐全', isRequired: true, order: 1 },
      { id: generateId(), category: '安全准备', content: '确认灭火器在位可用', isRequired: true, order: 2 },
      { id: generateId(), category: '操作确认', content: '确认已验电无残留电压', isRequired: true, order: 3 },
      { id: generateId(), category: '操作确认', content: '确认新模块型号与故障模块一致', isRequired: true, order: 4 },
    ],
    attachments: ['电源模块技术手册.pdf'],
    prerequisites: ['需持有电气维修资质', '需持有高压电工作业证'],
    estimatedDuration: 110, difficulty: 'advanced',
    author: '李建国', createdAt: '2025-08-20', updatedAt: '2026-02-10', publishedAt: '2026-02-10',
  },
  {
    id: 'sop-004', title: '天线伺服系统日常检查流程', code: generateSOPCode(),
    equipmentType: '雷达系统', category: '日常检查',
    description: '本SOP规定了相控阵雷达天线伺服系统的日常检查步骤',
    version: '1.0', status: 'published',
    steps: [
      { id: generateId(), stepNumber: 1, title: '运转前检查', description: '1. 检查天线周围无障碍物\n2. 检查伺服控制柜指示灯状态\n3. 检查润滑系统油位', imageUrls: [], duration: 10, requiredTools: [], safetyNotes: [], warningLevel: 'none' },
      { id: generateId(), stepNumber: 2, title: '运转测试', description: '1. 低速运转测试方位和俯仰\n2. 观察运转是否平稳无卡顿\n3. 监听有无异常噪声', imageUrls: [], duration: 15, requiredTools: [], safetyNotes: ['注意天线运动范围'], warningLevel: 'caution' },
      { id: generateId(), stepNumber: 3, title: '参数记录', description: '1. 记录电机运行电流\n2. 记录运转速度\n3. 记录环境温度和湿度\n4. 填写日常检查记录表', imageUrls: [], duration: 10, requiredTools: ['数字万用表', '红外测温仪'], safetyNotes: [], warningLevel: 'none' },
    ],
    safetyChecklist: [
      { id: generateId(), category: '环境检查', content: '确认天线运动范围内无人员或障碍物', isRequired: true, order: 1 },
      { id: generateId(), category: '操作确认', content: '完成日常检查记录', isRequired: true, order: 2 },
    ],
    attachments: ['日常检查记录表.xlsx'],
    prerequisites: ['需了解天线伺服系统基本原理'],
    estimatedDuration: 35, difficulty: 'beginner',
    author: '张伟', createdAt: '2026-01-05', updatedAt: '2026-01-05', publishedAt: '2026-01-05',
  },
]

export const seedSafetyChecklists: SafetyChecklist[] = [
  {
    id: 'checklist-001', title: '高压电工作业安全检查表', equipmentType: '通用',
    items: [
      { id: generateId(), category: '个人防护', content: '绝缘手套外观检查无破损', isRequired: true, order: 1 },
      { id: generateId(), category: '个人防护', content: '绝缘鞋穿戴完好', isRequired: true, order: 2 },
      { id: generateId(), category: '工具检查', content: '验电器功能正常', isRequired: true, order: 3 },
      { id: generateId(), category: '工具检查', content: '万用表电池电量充足', isRequired: true, order: 4 },
      { id: generateId(), category: '环境检查', content: '工作区域照明充足', isRequired: false, order: 5 },
      { id: generateId(), category: '环境检查', content: '灭火器在位且未过期', isRequired: true, order: 6 },
      { id: generateId(), category: '操作确认', content: '已挂牌"正在维修"警示', isRequired: true, order: 7 },
      { id: generateId(), category: '操作确认', content: '双人操作已确认', isRequired: true, order: 8 },
    ],
    createdAt: '2026-01-01', updatedAt: '2026-01-01',
  },
  {
    id: 'checklist-002', title: '高处作业安全检查表', equipmentType: '通用',
    items: [
      { id: generateId(), category: '个人防护', content: '安全带检查无破损', isRequired: true, order: 1 },
      { id: generateId(), category: '个人防护', content: '安全帽佩戴正确', isRequired: true, order: 2 },
      { id: generateId(), category: '环境检查', content: '作业平台稳固可靠', isRequired: true, order: 3 },
      { id: generateId(), category: '环境检查', content: '下方设置警戒区域', isRequired: true, order: 4 },
      { id: generateId(), category: '操作确认', content: '工具已系安全绳', isRequired: true, order: 5 },
    ],
    createdAt: '2026-01-01', updatedAt: '2026-01-01',
  },
]

export const seedInspectionLogs: InspectionLog[] = [
  {
    id: generateId(), checklistId: 'checklist-001', checklistTitle: '高压电工作业安全检查表',
    equipmentId: 'eq-main-001', equipmentName: 'XX型相控阵雷达',
    inspector: '李建国', inspectedAt: '2026-05-08 14:00',
    results: [
      { itemId: seedSafetyChecklists[0].items[0].id, passed: true, remarks: '' },
      { itemId: seedSafetyChecklists[0].items[1].id, passed: true, remarks: '' },
      { itemId: seedSafetyChecklists[0].items[2].id, passed: true, remarks: '' },
      { itemId: seedSafetyChecklists[0].items[3].id, passed: true, remarks: '' },
      { itemId: seedSafetyChecklists[0].items[4].id, passed: true, remarks: '' },
      { itemId: seedSafetyChecklists[0].items[5].id, passed: true, remarks: '' },
      { itemId: seedSafetyChecklists[0].items[6].id, passed: true, remarks: '' },
      { itemId: seedSafetyChecklists[0].items[7].id, passed: true, remarks: '' },
    ],
    overallResult: 'passed', duration: 10,
  },
]
