import type { Course, TrainingMaterial, AssessmentRecord } from '@/types'
import { generateId, generateCourseCode } from '@/utils/helpers'

export const seedCourses: Course[] = [
  {
    id: 'course-001', title: '相控阵雷达原理与维修基础', code: generateCourseCode(),
    category: 'theory', description: '系统学习相控阵雷达的基本原理、系统组成和维修基础知识',
    objectives: ['掌握相控阵雷达工作原理', '了解KLJ-7A系统架构', '掌握基本维修方法和安全规范'],
    content: [
      { id: generateId(), title: '相控阵雷达概论', type: 'lecture', content: '相控阵雷达发展历史、工作原理、关键技术', duration: 90, materials: [], order: 1 },
      { id: generateId(), title: 'KLJ-7A系统架构', type: 'lecture', content: '天线阵面、发射机、接收机、信号处理、数据处理各分系统介绍', duration: 120, materials: [], order: 2 },
      { id: generateId(), title: '维修安全规范', type: 'lecture', content: '高压安全、辐射安全、防静电安全', duration: 60, materials: [], order: 3 },
      { id: generateId(), title: '理论考核', type: 'assessment', content: '理论知识综合测试', duration: 60, materials: [], order: 4 },
    ],
    duration: 330, instructor: '陈志远',
    prerequisites: ['具备电子工程基础知识'],
    equipmentTypes: ['雷达系统'],
    materials: [],
    status: 'published', maxStudents: 15, enrolledCount: 8, completionRate: 75,
    createdAt: '2025-06-01', updatedAt: '2026-03-01',
  },
  {
    id: 'course-002', title: 'T/R组件测试与更换实操训练', code: generateCourseCode(),
    category: 'practical', description: '通过实操训练掌握T/R组件的测试方法和更换流程',
    objectives: ['掌握T/R组件性能测试方法', '熟练完成T/R组件更换操作', '掌握更换后的校准流程'],
    content: [
      { id: generateId(), title: 'T/R组件工作原理', type: 'lecture', content: 'T/R组件电路原理、关键指标、常见故障模式', duration: 60, materials: [], order: 1 },
      { id: generateId(), title: '测试仪器使用演示', type: 'demonstration', content: '矢量网络分析仪、功率计的使用方法', duration: 45, materials: [], order: 2 },
      { id: generateId(), title: '组件更换实操', type: 'hands-on', content: '分组进行T/R组件拆卸与安装实操', duration: 120, materials: [], order: 3 },
      { id: generateId(), title: '性能验证与校准实操', type: 'hands-on', content: '测试新组件性能并完成通道校准', duration: 90, materials: [], order: 4 },
      { id: generateId(), title: '实操考核', type: 'assessment', content: '独立完成T/R组件更换全流程', duration: 60, materials: [], order: 5 },
    ],
    duration: 375, instructor: '陈志远',
    prerequisites: ['完成相控阵雷达原理与维修基础课程'],
    equipmentTypes: ['雷达系统'],
    materials: [],
    status: 'published', maxStudents: 8, enrolledCount: 6, completionRate: 83,
    createdAt: '2025-08-15', updatedAt: '2026-02-20',
  },
  {
    id: 'course-003', title: '雷达电源系统维修培训', code: generateCourseCode(),
    category: 'combined', description: '学习雷达电源系统的原理、检测和维修方法',
    objectives: ['掌握电源系统架构', '学会电源故障诊断方法', '能独立完成电源模块更换'],
    content: [
      { id: generateId(), title: '电源系统原理', type: 'lecture', content: '一次电源、二次电源、配电系统原理', duration: 90, materials: [], order: 1 },
      { id: generateId(), title: '电源检测与诊断', type: 'demonstration', content: '使用示波器和万用表进行电源质量检测', duration: 60, materials: [], order: 2 },
      { id: generateId(), title: '电源模块更换实操', type: 'hands-on', content: '断电操作、模块更换、上电测试', duration: 90, materials: [], order: 3 },
      { id: generateId(), title: '综合考核', type: 'assessment', content: '电源故障模拟诊断与修复', duration: 60, materials: [], order: 4 },
    ],
    duration: 300, instructor: '李建国',
    prerequisites: ['需持有高压电工作业证'],
    equipmentTypes: ['雷达系统'],
    materials: [],
    status: 'published', maxStudents: 10, enrolledCount: 5, completionRate: 60,
    createdAt: '2025-10-01', updatedAt: '2026-01-15',
  },
]

export const seedMaterials: TrainingMaterial[] = [
  { id: generateId(), title: 'KLJ-7A雷达技术手册', type: 'manual', format: 'pdf', description: 'KLJ-7A型相控阵雷达完整技术手册', fileSize: 15728640, tags: ['技术手册', '雷达', 'KLJ-7A'], courseId: 'course-001', uploadDate: '2025-06-01', downloadCount: 45 },
  { id: generateId(), title: 'T/R组件更换教学视频', type: 'video', format: 'mp4', description: 'T/R组件更换全流程示范教学视频', fileSize: 524288000, tags: ['视频教程', 'T/R组件', '实操'], courseId: 'course-002', uploadDate: '2025-08-20', downloadCount: 32 },
  { id: generateId(), title: '维修安全规范手册', type: 'document', format: 'pdf', description: '装备维修安全操作规范汇编', fileSize: 2097152, tags: ['安全', '规范'], courseId: 'course-001', uploadDate: '2025-06-05', downloadCount: 28 },
  { id: generateId(), title: '矢量网络分析仪操作指南', type: 'reference', format: 'pdf', description: 'E5071C矢量网络分析仪操作指南', fileSize: 5242880, tags: ['仪器', '操作指南'], courseId: 'course-002', uploadDate: '2025-08-18', downloadCount: 20 },
  { id: generateId(), title: '电源系统原理图解', type: 'presentation', format: 'pptx', description: '雷达电源系统原理图解PPT', fileSize: 8388608, tags: ['电源', '原理'], courseId: 'course-003', uploadDate: '2025-10-05', downloadCount: 15 },
  { id: generateId(), title: '示波器测量技巧', type: 'video', format: 'mp4', description: '数字示波器在电源检测中的应用技巧', fileSize: 262144000, tags: ['视频', '测量', '示波器'], courseId: 'course-003', uploadDate: '2025-10-10', downloadCount: 18 },
]

export const seedAssessments: AssessmentRecord[] = [
  { id: generateId(), personnelId: 'person-006', personnelName: '王强', courseId: 'course-001', courseTitle: '相控阵雷达原理与维修基础', type: 'theory', score: 88, maxScore: 100, percentage: 88, grade: 'good', status: 'completed', takenAt: '2025-09-15', evaluator: '陈志远', remarks: '理论知识掌握较好', skillResults: [] },
  { id: generateId(), personnelId: 'person-004', personnelName: '赵明', courseId: 'course-001', courseTitle: '相控阵雷达原理与维修基础', type: 'theory', score: 92, maxScore: 100, percentage: 92, grade: 'excellent', status: 'completed', takenAt: '2025-09-15', evaluator: '陈志远', remarks: '成绩优秀', skillResults: [] },
  { id: generateId(), personnelId: 'person-007', personnelName: '孙磊', courseId: 'course-001', courseTitle: '相控阵雷达原理与维修基础', type: 'theory', score: 65, maxScore: 100, percentage: 65, grade: 'pass', status: 'completed', takenAt: '2025-09-15', evaluator: '陈志远', remarks: '需加强学习', skillResults: [] },
  { id: generateId(), personnelId: 'person-006', personnelName: '王强', courseId: 'course-002', courseTitle: 'T/R组件测试与更换实操训练', type: 'practical', score: 85, maxScore: 100, percentage: 85, grade: 'good', status: 'completed', takenAt: '2025-12-10', evaluator: '陈志远', remarks: '操作规范，流程完整', skillResults: [{ skillName: '组件拆卸', score: 42, maxScore: 50, comment: '操作规范' }, { skillName: '组件安装', score: 43, maxScore: 50, comment: '力矩控制准确' }] },
  { id: generateId(), personnelId: 'person-002', personnelName: '李建国', courseId: 'course-003', courseTitle: '雷达电源系统维修培训', type: 'comprehensive', score: 95, maxScore: 100, percentage: 95, grade: 'excellent', status: 'completed', takenAt: '2026-01-20', evaluator: '刘部长', remarks: '电源维修技能突出', skillResults: [{ skillName: '故障诊断', score: 48, maxScore: 50, comment: '诊断准确' }, { skillName: '模块更换', score: 47, maxScore: 50, comment: '操作熟练' }] },
]
