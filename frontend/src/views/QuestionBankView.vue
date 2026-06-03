<template>
  <div class="space-y-4">
    <div class="card">
      <h1 class="text-xl font-bold text-gray-800 mb-4">📋 题库浏览</h1>

      <!-- Filters -->
      <div class="flex flex-col sm:flex-row gap-3 mb-4">
        <div class="flex space-x-2">
          <button v-for="t in typeFilters" :key="t.value"
            @click="currentType = t.value; page = 1; fetchQuestions()"
            class="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            :class="currentType === t.value ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
            {{ t.label }}
          </button>
        </div>
        <div class="flex-1">
          <input v-model="searchQuery" @keyup.enter="page = 1; fetchQuestions()"
            placeholder="搜索题目..." class="input-field" />
        </div>
      </div>

      <!-- Question count -->
      <p class="text-sm text-gray-500 mb-4">共 {{ total }} 题</p>

      <!-- Question list -->
      <div v-if="loading" class="py-8">
        <LoadingSpinner text="加载题目..." />
      </div>

      <div v-else-if="questions.length === 0" class="text-center py-8 text-gray-400">
        暂无题目
      </div>

      <div v-else class="space-y-3">
        <div v-for="q in questions" :key="q.id" class="p-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center space-x-2 mb-1.5">
                <span class="inline-flex px-2 py-0.5 rounded text-xs font-medium"
                  :class="typeBadge(q.type)">{{ typeLabel(q.type) }}</span>
                <span class="text-xs text-gray-400">#{{ q.id }}</span>
              </div>
              <p class="text-sm text-gray-800">{{ q.question_text }}</p>
              <div class="mt-2 text-xs text-gray-400">
                答案：<span class="font-medium text-gray-600">{{ q.correct_answer }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="pages > 1" class="flex justify-center items-center space-x-2 mt-6">
        <button @click="page--; fetchQuestions()" :disabled="page <= 1"
          class="px-3 py-1.5 rounded-lg text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed">
          上一页
        </button>
        <span class="text-sm text-gray-500">{{ page }} / {{ pages }}</span>
        <button @click="page++; fetchQuestions()" :disabled="page >= pages"
          class="px-3 py-1.5 rounded-lg text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed">
          下一页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const questions = ref([])
const loading = ref(true)
const total = ref(0)
const page = ref(1)
const pages = ref(1)
const currentType = ref('')
const searchQuery = ref('')

const typeFilters = [
  { label: '全部', value: '' },
  { label: '单选题', value: 'single' },
  { label: '判断题', value: 'truefalse' },
  { label: '填空题', value: 'fillblank' },
]

function typeLabel(t) {
  return { single: '单选', truefalse: '判断', fillblank: '填空' }[t] || t
}

function typeBadge(t) {
  return {
    single: 'bg-blue-100 text-blue-700',
    truefalse: 'bg-amber-100 text-amber-700',
    fillblank: 'bg-purple-100 text-purple-700',
  }[t] || 'bg-gray-100 text-gray-700'
}

async function fetchQuestions() {
  loading.value = true
  try {
    const params = { page: page.value, per_page: 20 }
    if (currentType.value) params.type = currentType.value
    if (searchQuery.value) params.search = searchQuery.value
    const res = await api.getQuestions(params)
    questions.value = res.data.items
    total.value = res.data.total
    pages.value = res.data.pages
  } catch (e) {
    console.error('Failed to fetch questions:', e)
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchQuestions())
</script>
