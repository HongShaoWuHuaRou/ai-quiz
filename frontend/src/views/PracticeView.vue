<template>
  <div class="max-w-lg mx-auto space-y-6">
    <div class="card">
      <h1 class="text-xl font-bold text-gray-800 mb-4">✏️ 练习模式</h1>
      <p class="text-sm text-gray-500 mb-6">自由选题，边答边学，每题即时查看解析</p>

      <!-- Question count -->
      <div class="mb-5">
        <label class="block text-sm font-medium text-gray-700 mb-2">题目数量</label>
        <div class="grid grid-cols-4 gap-2">
          <button v-for="n in [5, 10, 20, 50]" :key="n"
            @click="config.question_count = n"
            class="py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            :class="config.question_count === n ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
            {{ n }}题
          </button>
        </div>
      </div>

      <!-- Type filter -->
      <div class="mb-5">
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

      <!-- Source -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">题目来源</label>
        <div class="grid grid-cols-2 gap-2 mb-2">
          <button @click="config.source = 'all'"
            class="py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            :class="config.source === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
            📋 全部题库
          </button>
          <button @click="config.source = 'unanswered'"
            class="py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            :class="config.source === 'unanswered' ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'">
            🆕 优先未刷
          </button>
          <button @click="config.source = 'sequential'"
            class="py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            :class="config.source === 'sequential' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
            🔢 按顺序刷
          </button>
          <button @click="config.source = 'wrong_book'"
            class="py-2 px-3 rounded-lg text-sm font-medium transition-colors"
            :class="config.source === 'wrong_book' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
            📖 错题本
          </button>
        </div>
        <p class="text-xs text-gray-400 mt-1">
          <template v-if="config.source === 'unanswered'">优先选还没做过的题，确保全面覆盖</template>
          <template v-else-if="config.source === 'sequential'">按题目编号从1到160顺序练习</template>
          <template v-else-if="config.source === 'wrong_book'">只练之前做错的题目</template>
          <template v-else>从全部题库中随机选题</template>
        </p>
      </div>

      <!-- Error -->
      <div v-if="error" class="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm">{{ error }}</div>

      <!-- Start -->
      <button @click="startPractice" :disabled="starting" class="btn-primary w-full text-lg">
        {{ starting ? '准备中...' : '开始练习' }}
      </button>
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
  question_count: 10,
  question_type: '',
  source: 'all',
})

const typeOptions = [
  { label: '全部', value: '' },
  { label: '单选', value: 'single' },
  { label: '判断', value: 'truefalse' },
  { label: '填空', value: 'fillblank' },
]

async function startPractice() {
  starting.value = true
  error.value = ''
  try {
    const body = {
      mode: 'practice',
      config: {
        question_count: config.question_count,
        question_type: config.question_type || null,
        source: config.source,
        time_limit: null,
      }
    }
    const res = await api.createSession(body)
    // Store questions for the session view
    sessionStorage.setItem(`practice_${res.data.id}`, JSON.stringify(res.data.questions))
    router.push(`/practice/${res.data.id}`)
  } catch (e) {
    error.value = e.response?.data?.detail || '创建练习失败，请重试'
  } finally {
    starting.value = false
  }
}
</script>
