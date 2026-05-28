<template>
  <div class="page-container">
    <div class="page-header">
      <h2>课程详情</h2>
      <div>
        <el-button @click="$router.push(`/training/courses/${course?.id}/edit`)">编辑</el-button>
        <el-button @click="$router.back()">返回</el-button>
      </div>
    </div>

    <div v-if="!course" style="text-align:center;padding:60px;color:var(--text-secondary)">课程不存在</div>

    <template v-else>
      <div class="card-wrapper" style="margin-bottom:16px">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="课程名称">{{ course.title }}</el-descriptions-item>
          <el-descriptions-item label="编号">{{ course.code }}</el-descriptions-item>
          <el-descriptions-item label="类别">{{ course.category === 'theory' ? '理论' : course.category === 'practical' ? '实操' : course.category === 'simulation' ? '模拟' : '综合' }}</el-descriptions-item>
          <el-descriptions-item label="讲师">{{ course.instructor }}</el-descriptions-item>
          <el-descriptions-item label="总时长">{{ course.duration }}分钟</el-descriptions-item>
          <el-descriptions-item label="报名情况">{{ course.enrolledCount }}/{{ course.maxStudents }}</el-descriptions-item>
          <el-descriptions-item label="完成率">{{ course.completionRate }}%</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="course.status === 'published' ? 'success' : 'info'">{{ course.status === 'draft' ? '草稿' : course.status === 'published' ? '已发布' : '已归档' }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="描述" :span="2">{{ course.description }}</el-descriptions-item>
          <el-descriptions-item label="课程目标" :span="2">
            <el-tag v-for="(o, i) in course.objectives" :key="i" style="margin:2px">{{ o }}</el-tag>
          </el-descriptions-item>
        </el-descriptions>
      </div>

      <div v-if="course.content.length > 0" class="card-wrapper">
        <div class="section-title">课程内容</div>
        <el-timeline>
          <el-timeline-item v-for="s in course.content" :key="s.id"
            :timestamp="`${s.duration}分钟`"
            :type="s.type === 'assessment' ? 'danger' : 'primary'">
            <p style="font-weight:600">{{ s.order }}. {{ s.title }}</p>
            <p style="color:var(--text-secondary);font-size:12px">{{ s.type === 'lecture' ? '讲授' : s.type === 'demonstration' ? '演示' : s.type === 'hands-on' ? '实操' : '考核' }}</p>
          </el-timeline-item>
        </el-timeline>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTrainingStore } from '@/stores/trainingStore'
import type { Course } from '@/types'

const route = useRoute()
const trainingStore = useTrainingStore()
const course = ref<Course | null>(null)

onMounted(async () => {
  course.value = await trainingStore.fetchCourseById(route.params.id as string)
})
</script>
