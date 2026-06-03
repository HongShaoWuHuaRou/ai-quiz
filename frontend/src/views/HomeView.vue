<template>
  <div class="space-y-6">
    <!-- Hero -->
    <div class="card bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl md:text-3xl font-bold mb-2">🧠 AI知识刷题系统</h1>
          <p class="text-primary-100 text-sm md:text-base">掌握AI基础，从刷题开始</p>
        </div>
        <div class="hidden md:block text-6xl opacity-30">📚</div>
      </div>
      <div class="mt-5 flex flex-wrap gap-3">
        <router-link to="/practice" class="inline-flex items-center px-5 py-2.5 bg-white text-primary-700 rounded-lg font-medium text-sm hover:bg-primary-50 transition-colors">
          ✏️ 开始练习
        </router-link>
        <router-link to="/exam" class="inline-flex items-center px-5 py-2.5 bg-primary-500/30 text-white rounded-lg font-medium text-sm hover:bg-primary-500/40 transition-colors border border-white/20">
          📝 模拟考试
        </router-link>
      </div>
    </div>

    <!-- Stats overview -->
    <div v-if="loading" class="flex justify-center py-8">
      <LoadingSpinner text="加载数据..." />
    </div>

    <template v-else-if="stats">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatsCard label="总答题数" :value="stats.total_questions_answered" color="primary" />
        <StatsCard label="总正确数" :value="stats.total_correct" color="success" />
        <StatsCard label="整体正确率" :value="stats.overall_accuracy" suffix="%" color="primary" />
        <StatsCard label="错题本" :value="stats.wrong_book_count" color="danger" suffix="题" />
      </div>

      <!-- Coverage: the key metric for completeness -->
      <div class="card border-l-4 border-l-green-500">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm text-gray-500 mb-1">📊 覆盖度</div>
            <div class="text-2xl font-bold text-gray-800">
              {{ stats.questions_covered || 0 }}<span class="text-lg text-gray-400">/{{ stats.total_questions || 160 }}</span>
            </div>
            <div class="text-xs text-gray-400 mt-0.5">
              已刷过 {{ stats.coverage_pct || 0 }}% 的题目
            </div>
          </div>
          <!-- Progress ring -->
          <div class="relative w-16 h-16">
            <svg class="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e5e7eb" stroke-width="4" />
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#22c55e" stroke-width="4"
                stroke-dasharray="97.5" :stroke-dashoffset="97.5 - 97.5 * (stats.coverage_pct || 0) / 100"
                stroke-linecap="round" />
            </svg>
            <span class="absolute inset-0 flex items-center justify-center text-sm font-bold text-green-600">
              {{ stats.coverage_pct || 0 }}%
            </span>
          </div>
        </div>
        <!-- Progress bar -->
        <div class="mt-3 bg-gray-200 rounded-full h-2 overflow-hidden">
          <div class="h-full bg-green-500 rounded-full transition-all duration-500"
            :style="{ width: (stats.coverage_pct || 0) + '%' }"></div>
        </div>
        <div v-if="stats.coverage_pct >= 100" class="mt-2 text-sm text-green-600 font-medium">🎉 全部刷完了！</div>
        <div v-else class="mt-2 text-sm text-gray-400">
          还有 <span class="font-medium text-orange-500">{{ (stats.total_questions || 160) - (stats.questions_covered || 0) }}</span> 道题没刷过
          <router-link to="/practice" class="text-primary-600 ml-2">去刷 →</router-link>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatsCard label="总场次" :value="stats.total_sessions" color="primary" />
        <StatsCard label="练习场次" :value="stats.practice_sessions" color="primary" />
        <StatsCard label="考试场次" :value="stats.exam_sessions" color="primary" />
        <StatsCard label="平均分" :value="stats.average_exam_score" suffix="分" color="warning" />
      </div>
    </template>

    <!-- Quick actions -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
      <router-link v-for="a in actions" :key="a.to" :to="a.to"
        class="card flex flex-col items-center py-6 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer text-center">
        <span class="text-3xl mb-2">{{ a.icon }}</span>
        <span class="text-sm font-medium text-gray-700">{{ a.label }}</span>
        <span class="text-xs text-gray-400 mt-1">{{ a.desc }}</span>
      </router-link>
    </div>

    <!-- Recent sessions -->
    <div v-if="recentSessions.length > 0" class="card">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-semibold text-gray-800">最近记录</h2>
        <router-link to="/stats" class="text-sm text-primary-600">查看更多 →</router-link>
      </div>
      <div class="space-y-2">
        <div v-for="s in recentSessions" :key="s.id"
          class="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors">
          <div class="flex items-center space-x-3">
            <span class="text-lg">{{ s.mode === 'exam' ? '📝' : '✏️' }}</span>
            <div>
              <div class="text-sm font-medium text-gray-700">{{ s.mode === 'exam' ? '考试' : '练习' }}</div>
              <div class="text-xs text-gray-400">{{ s.started_at?.slice(0, 10) }}</div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-sm font-bold" :class="(s.score || 0) >= 60 ? 'text-green-600' : 'text-red-500'">
              {{ s.correct_count }}/{{ s.total_questions }}
            </div>
            <div v-if="s.score !== null" class="text-xs text-gray-400">{{ s.score }}分</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import StatsCard from '../components/StatsCard.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const stats = ref(null)
const loading = ref(true)
const recentSessions = ref([])

const actions = [
  { to: '/questions', icon: '📋', label: '题库浏览', desc: '查看全部160题' },
  { to: '/practice', icon: '✏️', label: '练习模式', desc: '分类随机练习' },
  { to: '/exam', icon: '📝', label: '模拟考试', desc: '限时答题测验' },
  { to: '/wrong-book', icon: '📖', label: '错题本', desc: '重点复习错题' },
]

onMounted(async () => {
  try {
    const [overviewRes, sessionsRes] = await Promise.all([
      api.getOverview(),
      api.getSessions({ per_page: 5 })
    ])
    stats.value = overviewRes.data
    recentSessions.value = sessionsRes.data.items || []
  } catch (e) {
    console.error('Failed to load stats:', e)
  } finally {
    loading.value = false
  }
})
</script>
