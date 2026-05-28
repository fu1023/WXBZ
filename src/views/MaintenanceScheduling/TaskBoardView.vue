<template>
  <div class="page-container">
    <div class="page-header">
      <h2>任务看板</h2>
    </div>

    <div v-if="schedulingStore.loading" v-loading="true" style="height:400px" />

    <template v-else>
      <div class="kanban-board">
        <div class="kanban-col">
          <div class="kanban-header todo">待办 ({{ schedulingStore.todoTasks.length }})</div>
          <div class="kanban-body">
            <div v-for="task in schedulingStore.todoTasks" :key="task.id" class="task-card" draggable="true"
              @dragstart="onDragStart(task)">
              <div class="task-title">{{ task.title }}</div>
              <div class="task-meta">
                <el-tag size="small">{{ task.assigneeName }}</el-tag>
                <StatusTag category="priority" :status="task.priority" size="small" />
              </div>
              <div class="task-actions">
                <el-button size="small" type="primary" @click="moveTask(task, 'in_progress')">开始</el-button>
              </div>
            </div>
          </div>
        </div>

        <div class="kanban-col">
          <div class="kanban-header progress">进行中 ({{ schedulingStore.inProgressTasks.length }})</div>
          <div class="kanban-body">
            <div v-for="task in schedulingStore.inProgressTasks" :key="task.id" class="task-card">
              <div class="task-title">{{ task.title }}</div>
              <div class="task-meta">
                <el-tag size="small">{{ task.assigneeName }}</el-tag>
                <StatusTag category="priority" :status="task.priority" size="small" />
              </div>
              <div v-if="task.checklist.length > 0" style="margin:8px 0">
                <div v-for="c in task.checklist" :key="c.id" class="check-item" @click="toggleCheck(task.id, c)">
                  <el-icon :color="c.isCompleted ? '#2E7D32' : '#909399'" style="cursor:pointer">
                    <component :is="c.isCompleted ? 'CircleCheckFilled' : 'CircleCheck'" />
                  </el-icon>
                  <span :style="{ textDecoration: c.isCompleted ? 'line-through' : 'none', color: c.isCompleted ? 'var(--text-secondary)' : '', fontSize: '12px' }">{{ c.content }}</span>
                </div>
              </div>
              <div class="task-actions">
                <el-button size="small" type="warning" @click="moveTask(task, 'todo')">退回</el-button>
                <el-button size="small" type="success" @click="moveTask(task, 'completed')">完成</el-button>
              </div>
            </div>
          </div>
        </div>

        <div class="kanban-col">
          <div class="kanban-header done">已完成 ({{ schedulingStore.completedTasks.length }})</div>
          <div class="kanban-body">
            <div v-for="task in schedulingStore.completedTasks" :key="task.id" class="task-card done-card">
              <div class="task-title">{{ task.title }}</div>
              <div class="task-meta">
                <el-tag size="small">{{ task.assigneeName }}</el-tag>
                <el-tag size="small" type="success">已完成</el-tag>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useSchedulingStore } from '@/stores/schedulingStore'
import { TaskStatus } from '@/types'
import StatusTag from '@/views/components/StatusTag.vue'

const schedulingStore = useSchedulingStore()

function onDragStart(task: any) {
  // Simplified drag - use buttons instead
}

async function moveTask(task: any, newStatus: string) {
  await schedulingStore.updateTaskStatus(task.id, newStatus as TaskStatus)
}

async function toggleCheck(taskId: string, item: any) {
  await schedulingStore.updateTaskChecklist(taskId, item.id, !item.isCompleted, '当前用户')
}

onMounted(() => schedulingStore.fetchTasks())
</script>

<style lang="scss" scoped>
.kanban-board { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; min-height: 400px; }
.kanban-col { background: var(--bg-color); border-radius: 8px; display: flex; flex-direction: column; }
.kanban-header { padding: 12px 16px; border-radius: 8px 8px 0 0; font-weight: 600; font-size: 14px; color: #fff;
  &.todo { background: #909399; } &.progress { background: #409EFF; } &.done { background: #2E7D32; }
}
.kanban-body { flex: 1; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
.task-card { background: var(--card-bg); border-radius: 6px; padding: 12px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.task-card.done-card { opacity: 0.7; }
.task-title { font-weight: 600; font-size: 14px; margin-bottom: 8px; }
.task-meta { display: flex; gap: 8px; align-items: center; margin-bottom: 8px; }
.task-actions { display: flex; gap: 6px; }
.check-item { display: flex; align-items: center; gap: 6px; padding: 4px 0; cursor: pointer; }
</style>
