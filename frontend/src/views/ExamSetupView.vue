<template>
  <div class="max-w-lg mx-auto space-y-6">
    <div class="card">
      <h1 class="text-xl font-bold text-gray-800 mb-4">📝 模拟考试</h1>
      <p class="text-sm text-gray-500 mb-6">限时答题，检验学习成果，交卷后查看分数和解析</p>

      <!-- Question count -->
      <div class="mb-5">
        <label class="block text-sm font-medium text-gray-700 mb-2">题目数量</label>
        <div class="grid grid-cols-4 gap-2">
          <button v-for="n in [10, 20, 30, 50]" :key="n"
            @click="config.question_count = n"
            class="py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            :class="config.question_count === n ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
            {{ n }}题
          </button>
        </div>
      </div>

      <!-- Time limit -->
      <div class="mb-5">
        <label class="block text-sm font-medium text-gray-700 mb-2">考试时间</label>
        <div class="grid grid-cols-3 gap-2">
          <button v-for="t in timeOptions" :key="t.value"
            @click="config.time_limit = t.value"
            class="py-3 px-3 rounded-lg text-sm font-medium transition-colors"
            :class="config.time_limit === t.value ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
            <div>{{ t.label }}</div>
            <div class="text-xs opacity-70">{{ t.desc }}</div>
          </button>
        </div>
      </div>

      <!-- Type filter -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">题型范围</label>
        <div class="grid grid-cols-4 gap-2">
          <button v-for="t in typeOptions" :key="t.value"
            @click="config.question_type = t.value"
            class="py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            :class="config.question_type === t.value ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
            {{ t.label }}
          </button>
        </div>
      </div>

      <!-- Error -->
      <div v-if="error" class="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm">{{ error }}</div>

      <!-- Start -->
      <button @click="startExam" :disabled="starting" class="btn-primary w-full text-lg">
        {{ starting ? '准备中...' : '开始考试' }}
      </button>

      <!-- Exam rules -->
      <div class="mt-6 p-4 rounded-lg bg-amber-50 border border-amber-100">
        <h3 class="text-sm font-medium text-amber-800 mb-2">⏱️ 考试规则</h3>
        <ul class="text-xs text-amber-700 space-y-1">
          <li>• 开始后将进入倒计时，时间到自动交卷</li>
          <li>• 可随时手动交卷，未答题目不计分</li>
          <li>• 交卷后显示分数和每题解析</li>
          <li>• 答错的题目会自动加入错题本</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

const router = useRouter()
const starting = ref(false)
const error = ref('')

const config = reactive({
  question_count: 20,
  question_type: '',
  time_limit: 1800,
})

const typeOptions = [
  { label: '全部', value: '' },
  { label: '单选', value: 'single' },
  { label: '判断', value: 'truefalse' },
  { label: '填空', value: 'fillblank' },
]

const timeOptions = [
  { label: '15分钟', value: 900, desc: '适合10题' },
  { label: '30分钟', value: 1800, desc: '适合20题' },
  { label: '60分钟', value: 3600, desc: '适合50题' },
]

async function startExam() {
  starting.value = true
  error.value = ''
  try {
    const body = {
      mode: 'exam',
      config: {
        question_count: config.question_count,
        question_type: config.question_type || null,
        time_limit: config.time_limit,
        source: 'all',
      }
    }
    const res = await api.createSession(body)
    // Store questions and time for the exam session view
    sessionStorage.setItem(`exam_${res.data.id}`, JSON.stringify(res.data.questions))
    sessionStorage.setItem(`exam_${res.data.id}_time`, res.data.time_limit)
    sessionStorage.setItem('activeExamSessionId', res.data.id)
    router.push(`/exam/${res.data.id}`)
  } catch (e) {
    error.value = e.response?.data?.detail || '创建考试失败，请重试'
  } finally {
    starting.value = false
  }
}
</script>
