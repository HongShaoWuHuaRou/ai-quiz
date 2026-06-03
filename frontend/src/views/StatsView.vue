<template>
  <div class="space-y-6">
    <div class="card">
      <h1 class="text-xl font-bold text-gray-800 mb-4">📊 学习统计</h1>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="py-12">
      <LoadingSpinner text="加载统计数据..." />
    </div>

    <template v-else>
      <!-- Overview -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatsCard label="总答题数" :value="overview.total_questions_answered" color="primary" />
        <StatsCard label="总正确数" :value="overview.total_correct" color="success" />
        <StatsCard label="整体正确率" :value="overview.overall_accuracy" suffix="%" color="primary" />
        <StatsCard label="错题本" :value="overview.wrong_book_count" suffix="题" color="danger" />
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatsCard label="练习场次" :value="overview.practice_sessions" color="primary" />
        <StatsCard label="考试场次" :value="overview.exam_sessions" color="primary" />
        <StatsCard label="考试平均分" :value="overview.average_exam_score" suffix="分" color="warning" />
        <StatsCard label="总场次" :value="overview.total_sessions" color="primary" />
      </div>

      <!-- By type -->
      <div class="card">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">按题型统计</h2>
        <div class="space-y-4">
          <div v-for="t in typeStats" :key="t.key" class="flex items-center">
            <span class="w-16 text-sm font-medium text-gray-600">{{ t.label }}</span>
            <div class="flex-1 mx-3 bg-gray-200 rounded-full h-4 overflow-hidden">
              <div class="h-full rounded-full progress-fill" :class="t.colorClass"
                :style="{ width: t.data.accuracy + '%' }"></div>
            </div>
            <span class="w-16 text-sm text-right font-mono font-medium" :class="t.textClass">
              {{ t.data.accuracy }}%
            </span>
            <span class="w-24 text-xs text-right text-gray-400">
              {{ t.data.correct }}/{{ t.data.answered }}
            </span>
          </div>
        </div>
      </div>

      <!-- Daily chart -->
      <div class="card">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">每日答题趋势（近14天）</h2>
        <div v-if="dailyStats.length === 0" class="text-center py-8 text-gray-400">
          暂无数据，开始答题吧
        </div>
        <div v-else class="overflow-x-auto">
          <div class="flex items-end space-x-1 h-32 min-w-[400px]">
            <div v-for="d in recentDaily" :key="d.date"
              class="flex-1 flex flex-col items-center justify-end min-w-[20px]"
              :title="`${d.date}: ${d.answered}题`">
              <div v-if="d.answered > 0" class="w-full bg-primary-400 rounded-t hover:bg-primary-500 transition-colors cursor-pointer"
                :style="{ height: Math.max(4, (d.answered / maxDaily) * 100) + '%' }"></div>
              <span class="text-[10px] text-gray-400 mt-1 hidden md:block">{{ d.date.slice(5) }}</span>
            </div>
          </div>
          <div class="flex items-center justify-between mt-2 text-xs text-gray-400 min-w-[400px]">
            <span v-for="d in recentDaily" :key="d.date" class="flex-1 text-center hidden md:block">
              {{ d.date.slice(5) }}
            </span>
          </div>
        </div>
        <p class="text-sm text-gray-500 mt-4 text-center">
          活跃天数：<span class="font-medium text-primary-600">{{ dailyActiveDays }}</span> / {{ dailyStats.length }}
        </p>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../api'
import StatsCard from '../components/StatsCard.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const loading = ref(true)
const overview = ref({
  total_questions_answered: 0, total_correct: 0, overall_accuracy: 0,
  total_sessions: 0, practice_sessions: 0, exam_sessions: 0,
  average_exam_score: 0, wrong_book_count: 0,
})
const byType = ref({ single: {}, truefalse: {}, fillblank: {} })
const dailyStats = ref([])

const typeStats = computed(() => [
  { key: 'single', label: '单选题', data: byType.value.single || {},
    colorClass: 'bg-blue-500', textClass: 'text-blue-600' },
  { key: 'truefalse', label: '判断题', data: byType.value.truefalse || {},
    colorClass: 'bg-amber-500', textClass: 'text-amber-600' },
  { key: 'fillblank', label: '填空题', data: byType.value.fillblank || {},
    colorClass: 'bg-purple-500', textClass: 'text-purple-600' },
])

const recentDaily = computed(() => dailyStats.value.slice(-14))
const maxDaily = computed(() => Math.max(1, ...recentDaily.value.map(d => d.answered)))
const dailyActiveDays = computed(() => recentDaily.value.filter(d => d.answered > 0).length)

onMounted(async () => {
  try {
    const [oRes, tRes, dRes] = await Promise.all([
      api.getOverview(), api.getByType(), api.getDaily({ days: 30 })
    ])
    overview.value = oRes.data
    byType.value = tRes.data
    dailyStats.value = dRes.data.daily || []
  } catch (e) {
    console.error('Failed to load stats:', e)
  } finally {
    loading.value = false
  }
})
</script>
