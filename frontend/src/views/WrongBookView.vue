<template>
  <div class="space-y-6">
    <div class="card">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h1 class="text-xl font-bold text-gray-800">📖 错题本</h1>
          <p class="text-sm text-gray-500 mt-1">答错的题目会自动收集到这里</p>
        </div>
        <button v-if="total > 0" @click="startPractice" :disabled="practicing"
          class="btn-primary text-sm">
          {{ practicing ? '准备中...' : '专项练习' }}
        </button>
      </div>

      <p v-if="total > 0" class="text-sm text-gray-500 mb-4">共 {{ total }} 道错题</p>
    </div>

    <!-- Empty -->
    <div v-if="!loading && items.length === 0" class="card text-center py-12 space-y-3">
      <div class="text-6xl">🌟</div>
      <h3 class="text-lg font-medium text-gray-700">还没有错题</h3>
      <p class="text-sm text-gray-400">继续练习，答错的题目会自动出现在这里</p>
      <router-link to="/practice" class="btn-primary inline-block mt-3">去练习</router-link>
    </div>

    <!-- Loading -->
    <div v-else-if="loading" class="py-8">
      <LoadingSpinner text="加载错题..." />
    </div>

    <!-- Wrong question list -->
    <div v-else class="space-y-3">
      <div v-for="item in items" :key="item.id" class="card">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center space-x-2 mb-2">
              <span class="inline-flex px-2 py-0.5 rounded text-xs font-medium"
                :class="typeBadge(item.question.type)">{{ typeLabel(item.question.type) }}</span>
              <span class="text-xs text-red-500">答错 {{ item.wrong_count }} 次</span>
            </div>
            <p class="text-sm text-gray-800 mb-2">{{ item.question.question_text }}</p>
            <div class="text-xs text-gray-500 space-y-0.5">
              <div>正确答案：<span class="font-medium text-green-600">{{ item.question.correct_answer }}</span></div>
              <div v-if="item.question.explanation" class="text-blue-600">📖 {{ item.question.explanation }}</div>
            </div>
          </div>

          <!-- Remove button -->
          <button @click="confirmRemove(item)" class="ml-3 p-2 text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
            :disabled="removing === item.question_id">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="pages > 1" class="flex justify-center items-center space-x-2">
        <button @click="page--; fetchItems()" :disabled="page <= 1"
          class="px-3 py-1.5 rounded-lg text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50">上一页</button>
        <span class="text-sm text-gray-500">{{ page }} / {{ pages }}</span>
        <button @click="page++; fetchItems()" :disabled="page >= pages"
          class="px-3 py-1.5 rounded-lg text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50">下一页</button>
      </div>
    </div>

    <!-- Confirm remove modal -->
    <teleport to="body">
      <transition name="fade">
        <div v-if="removeTarget" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div class="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center">
            <div class="text-4xl mb-3">✅</div>
            <p class="text-gray-700 mb-4">确认已掌握此题，移出错题本？</p>
            <div class="flex space-x-3">
              <button @click="removeTarget = null" class="flex-1 btn-secondary">取消</button>
              <button @click="doRemove" class="flex-1 btn-primary">确认掌握</button>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const router = useRouter()

const loading = ref(true)
const items = ref([])
const total = ref(0)
const page = ref(1)
const pages = ref(1)
const removing = ref(null)
const removeTarget = ref(null)
const practicing = ref(false)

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

async function fetchItems() {
  loading.value = true
  try {
    const res = await api.getWrongBook({ page: page.value, per_page: 20 })
    items.value = res.data.items
    total.value = res.data.total
    pages.value = res.data.pages
  } catch (e) {
    console.error('Failed to fetch wrong book:', e)
  } finally {
    loading.value = false
  }
}

function confirmRemove(item) {
  removeTarget.value = item
}

async function doRemove() {
  if (!removeTarget.value) return
  const qid = removeTarget.value.question_id
  removing.value = qid
  try {
    await api.removeFromWrongBook(qid)
    removeTarget.value = null
    await fetchItems()
  } catch (e) {
    console.error('Failed to remove:', e)
  } finally {
    removing.value = null
  }
}

async function startPractice() {
  practicing.value = true
  try {
    const res = await api.practiceWrongBook(10)
    const ids = res.data.question_ids
    if (ids && ids.length > 0) {
      const createRes = await api.createSession({
        mode: 'practice',
        config: {
          question_count: ids.length,
          question_type: null,
          source: 'wrong_book',
          time_limit: null,
        },
        question_ids: ids,
      })
      sessionStorage.setItem(`practice_${createRes.data.id}`, JSON.stringify(createRes.data.questions))
      router.push(`/practice/${createRes.data.id}`)
    }
  } catch (e) {
    console.error('Failed to start practice:', e)
  } finally {
    practicing.value = false
  }
}

onMounted(() => fetchItems())
</script>
