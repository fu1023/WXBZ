<template>
  <div class="sidebar" :class="{ collapsed: appStore.sidebarCollapsed }">
    <div class="sidebar-header">
      <div class="logo">
        <span class="logo-icon">装</span>
        <Transition name="fade">
          <span v-show="!appStore.sidebarCollapsed" class="logo-text">维修保障系统</span>
        </Transition>
      </div>
    </div>
    <el-menu
      :collapse="appStore.sidebarCollapsed"
      background-color="transparent"
      text-color="var(--sidebar-text)"
      active-text-color="var(--sidebar-active)"
      class="sidebar-menu"
    >
      <el-menu-item @click="openWin('Dashboard', '工作台')">
        <el-icon><Odometer /></el-icon>
        <template #title>工作台</template>
      </el-menu-item>
      <el-sub-menu index="/equipment">
        <template #title>
          <el-icon><Monitor /></el-icon>
          <span>装备健康管理</span>
        </template>
        <el-menu-item @click="openWin('EquipmentHealth', '健康状态')">健康状态</el-menu-item>
        <el-menu-item @click="openWin('TrendAnalysis', '趋势分析')">趋势分析</el-menu-item>
        <el-menu-item @click="openWin('FaultHistory', '故障记录')">故障记录</el-menu-item>
        <el-menu-item @click="openWin('FaultPrediction', '故障预测')">故障预测</el-menu-item>
      </el-sub-menu>
      <el-sub-menu index="/plan">
        <template #title>
          <el-icon><Document /></el-icon>
          <span>方案设计</span>
        </template>
        <el-menu-item @click="openWin('PlanList', '维修方案')">维修方案</el-menu-item>
        <el-menu-item @click="openWin('TemplateList', '方案模板')">方案模板</el-menu-item>
        <el-menu-item @click="openWin('ApprovalWorkflow', '审批流程')">审批流程</el-menu-item>
      </el-sub-menu>
      <el-sub-menu index="/resource">
        <template #title>
          <el-icon><User /></el-icon>
          <span>资源调配</span>
        </template>
        <el-menu-item @click="openWin('PersonnelList', '人员管理')">人员管理</el-menu-item>
        <el-menu-item @click="openWin('SpareParts', '备件管理')">备件管理</el-menu-item>
        <el-menu-item @click="openWin('ToolManagement', '工具管理')">工具管理</el-menu-item>
      </el-sub-menu>
      <el-sub-menu index="/procedure">
        <template #title>
          <el-icon><List /></el-icon>
          <span>操作流程</span>
        </template>
        <el-menu-item @click="openWin('SOPList', 'SOP库')">SOP库</el-menu-item>
        <el-menu-item @click="openWin('SafetyChecklist', '安全检查')">安全检查</el-menu-item>
      </el-sub-menu>
      <el-sub-menu index="/scheduling">
        <template #title>
          <el-icon><Calendar /></el-icon>
          <span>维修保障规划</span>
        </template>
        <el-menu-item @click="openWin('ScheduleList', '维修计划')">维修计划</el-menu-item>
        <el-menu-item @click="openWin('TaskBoard', '任务看板')">任务看板</el-menu-item>
      </el-sub-menu>
      <el-sub-menu index="/training">
        <template #title>
          <el-icon><Reading /></el-icon>
          <span>维修保障训练</span>
        </template>
        <el-menu-item @click="openWin('CourseList', '培训课程')">培训课程</el-menu-item>
        <el-menu-item @click="openWin('MaterialLibrary', '资料库')">资料库</el-menu-item>
        <el-menu-item @click="openWin('SkillAssessment', '技能考核')">技能考核</el-menu-item>
      </el-sub-menu>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '@/stores/appStore'
import { useWindowStore } from '@/stores/windowStore'

const appStore = useAppStore()
const windowStore = useWindowStore()

function openWin(name: string, title: string) {
  windowStore.openWindow(name, title)
}
</script>

<style lang="scss" scoped>
.sidebar {
  width: $sidebar-width;
  height: 100vh;
  display: flex;
  flex-direction: column;
  transition: width 0.3s;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--glass-bg-strong);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  border-right: 1px solid var(--glass-border);
  position: relative;
  z-index: 15;

  &.collapsed {
    width: $sidebar-collapsed-width;
  }
}

.sidebar-header {
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--glass-border);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  width: 32px;
  height: 32px;
  background: $color-primary-light;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  flex-shrink: 0;
}

.logo-text {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
}

.sidebar-menu {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  border-right: none !important;

  &:not(.el-menu--collapse) {
    width: 100%;
  }

  :deep(.el-sub-menu__title),
  :deep(.el-menu-item) {
    &:hover {
      background-color: rgba(79, 195, 247, 0.08) !important;
    }
  }
}
</style>
