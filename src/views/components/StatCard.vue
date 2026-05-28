<template>
  <div class="stat-card" :class="[`stat-${type}`]" @click="$emit('click')">
    <div class="stat-icon">
      <el-icon :size="24"><component :is="icon" /></el-icon>
    </div>
    <div class="stat-info">
      <div class="stat-value">{{ value }}</div>
      <div class="stat-label">{{ label }}</div>
    </div>
    <div v-if="trend !== undefined" class="stat-trend" :class="trend > 0 ? 'up' : 'down'">
      <el-icon><component :is="trend > 0 ? 'CaretTop' : 'CaretBottom'" /></el-icon>
      {{ Math.abs(trend) }}%
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: any
  label: string
  value: string | number
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
  trend?: number
}>()

defineEmits<{ click: [] }>()
</script>

<style lang="scss" scoped>
.stat-card {
  background: var(--card-bg);
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: $card-shadow;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  }
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-primary .stat-icon { background: rgba(#1B3A5C, 0.1); color: #1B3A5C; }
.stat-success .stat-icon { background: rgba(#2E7D32, 0.1); color: #2E7D32; }
.stat-warning .stat-icon { background: rgba(#E67E22, 0.1); color: #E67E22; }
.stat-danger .stat-icon { background: rgba(#C0392B, 0.1); color: #C0392B; }
.stat-info .stat-icon { background: rgba(#409EFF, 0.1); color: #409EFF; }

.stat-info { flex: 1; min-width: 0; }

.stat-value { font-size: 24px; font-weight: 700; color: var(--text-primary); line-height: 1.2; }
.stat-label { font-size: 13px; color: var(--text-secondary); margin-top: 4px; }

.stat-trend { font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 2px; }
.stat-trend.up { color: #2E7D32; }
.stat-trend.down { color: #C0392B; }
</style>
