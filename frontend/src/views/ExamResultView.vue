<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <!-- Loading -->
    <div v-if="loading" class="py-12">
      <LoadingSpinner text="加载结果..." />
    </div>

    <template v-else-if="session">
      <!-- Score card -->
      <div class="card text-center space-y-3">
        <div class="text-5xl">{{ scoreEmoji }}</div>
        <h1 class="text-2xl font-bold text-gray-800">考试结束</h1>
        <div class="text-5xl font-bold" :class="scoreColor">{{ session.score }}<span class="text-xl">分</span></div>
        <div class="flex justify-center space-x-6 text-sm text-gray-500">
          <span>✅ {{ session.correct_count }} 正确</span>
          <span>❌ {{ session.total_questions - session.correct_count }} 错误</span>
        </div>
        <div class="flex justify-center space-x-3 pt-3">
          <router-link to="/exam" class="btn-primary">再考一次</router-link>
          <router-link to="/" class="btn-secondary">返回首页</router-link>
        </div>
      </div>

      <!-- Answer review -->
      <div class="card">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">📋 答题回顾</h2>
        <div class="space-y-4">
          <div v-for="(a, i) in answers" :key="i" class="p-3 rounded-lg border"
            :class="a.is_correct ? 'border-green-200 bg-green-50/50' : 'border-red-200 bg-red-50/50'">
            <div class="flex items-start justify-between mb-1">
              <div class="flex items-center space-x-2">
                <span class="text-sm font-medium text-gray-500">#{{ i + 1 }}</span>
                <span class="inline-flex px-2 py-0.5 rounded text-xs font-medium"
                  :class="a.is_correct ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'">
                  {{ a.is_correct ? '正确' : '错误' }}
                </span>
              </div>
            </div>
            <p class="text-sm text-gray-800 mb-1">{{ a.question_text }}</p>
            <div class="text-xs space-y-0.5">
              <div v-if="a.user_answer" class="text-gray-500">
                你的答案：<span :class="a.is_correct ? 'text-green-600 font-medium' : 'text-red-600 font-medium'">{{ a.user_answer }}</span>
              </div>
              <div v-else class="text-gray-400">未作答</div>
              <div v-if="!a.is_correct" class="text-gray-500">
                正确答案：<span class="text-green-600 font-medium">{{ a.correct_answer }}</span>
              </div>
              <div v-if="a.explanation" class="text-blue-600 mt-1">
                📖 {{ a.explanation }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const route = useRoute()

const loading = ref(true)
const session = ref(null)
const answers = ref([])

const scoreEmoji = computed(() => {
  const s = session.value?.score || 0
  if (s >= 90) return '🏆'
  if (s >= 80) return '🎉'
  if (s >= 60) return '👍'
  return '💪'
})

const scoreColor = computed(() => {
  const s = session.value?.score || 0
  if (s >= 90) return 'text-green-500'
  if (s >= 60) return 'text-primary-600'
  return 'text-red-500'
})

onMounted(async () => {
  try {
    const id = route.params.id
    const res = await api.getSession(id)
    session.value = res.data
    answers.value = res.data.answers || []
  } catch (e) {
    console.error('Failed to load result:', e)
  } finally {
    loading.value = false
  }
})
</script>
