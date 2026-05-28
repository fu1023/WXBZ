<template>
  <div class="page-container">
    <div class="page-header">
      <h2>培训课程</h2>
      <el-button type="primary" :icon="Plus" @click="$router.push('/training/courses/create')">新建课程</el-button>
    </div>

    <div v-if="trainingStore.loading" v-loading="true" style="height:400px" />

    <template v-else>
      <div class="course-grid">
        <div v-for="c in trainingStore.courses" :key="c.id" class="card-wrapper course-card"
          @click="$router.push(`/training/courses/${c.id}`)" style="cursor:pointer">
          <h3>{{ c.title }}</h3>
          <div class="course-meta">
            <el-tag size="small" :type="c.category === 'theory' ? 'info' : c.category === 'practical' ? 'success' : 'warning'">
              {{ c.category === 'theory' ? '理论' : c.category === 'practical' ? '实操' : c.category === 'simulation' ? '模拟' : '综合' }}
            </el-tag>
            <el-tag size="small" :type="c.status === 'published' ? 'success' : ''">
              {{ c.status === 'draft' ? '草稿' : c.status === 'published' ? '已发布' : '已归档' }}
            </el-tag>
          </div>
          <p class="course-desc">{{ c.description }}</p>
          <div class="course-stats">
            <span><el-icon><User /></el-icon> {{ c.enrolledCount }}/{{ c.maxStudents }}</span>
            <span><el-icon><Timer /></el-icon> {{ c.duration }}分钟</span>
            <span>完成率 {{ c.completionRate }}%</span>
          </div>
          <el-progress :percentage="c.completionRate" :stroke-width="6" :color="c.completionRate > 80 ? '#2E7D32' : '#409EFF'" />
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTrainingStore } from '@/stores/trainingStore'
import { Plus } from '@element-plus/icons-vue'

const trainingStore = useTrainingStore()
onMounted(() => trainingStore.fetchCourses())
</script>

<style lang="scss" scoped>
.course-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 16px; }
.course-card { transition: transform 0.2s; &:hover { transform: translateY(-2px); } }
.course-card h3 { font-size: 15px; margin-bottom: 8px; }
.course-meta { display: flex; gap: 8px; margin-bottom: 8px; }
.course-desc { font-size: 13px; color: var(--text-secondary); margin-bottom: 12px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.course-stats { display: flex; gap: 16px; font-size: 12px; color: var(--text-secondary); margin-bottom: 10px; align-items: center;
  span { display: flex; align-items: center; gap: 4px; }
}
</style>
