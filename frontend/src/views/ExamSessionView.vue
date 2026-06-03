<template>
  <div class="max-w-4xl mx-auto space-y-4">
    <!-- Loading -->
    <div v-if="loading" class="py-12">
      <LoadingSpinner text="加载考试..." />
    </div>

    <!-- Error -->
    <div v-else-if="error" class="card text-center py-12 space-y-4">
      <div class="text-4xl">😵</div>
      <p class="text-gray-500">{{ error }}</p>
      <router-link to="/exam" class="btn-primary inline-block">返回</router-link>
    </div>

    <!-- Main exam content -->
    <template v-else-if="questions.length > 0">
      <!-- Top bar -->
      <div class="card sticky top-14 z-20">
        <div class="flex items-center justify-between mb-3">
          <button @click="showConfirm = true" class="text-sm text-red-500 hover:text-red-700 font-medium">
            交卷
          </button>
          <SessionTimer :initial-seconds="timeLimit" :running="!submitted" @timeout="handleTimeout" />
          <span class="text-sm text-gray-500">{{ answeredCount }}/{{ questions.length }}</span>
        </div>
        <ProgressBar :current="answeredCount" :total="questions.length" />
      </div>

      <!-- Main area: question + palette -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <!-- Question -->
        <div class="lg:col-span-2">
          <QuestionCard
            v-if="currentIndex < questions.length"
            :key="questions[currentIndex].id"
            :question="questions[currentIndex]"
            :selected-answer="answers[currentIndex] || ''"
            :disabled="submitted"
            :question-number="`${currentIndex + 1} / ${questions.length}`"
            @select="handleSelect"
          />
        </div>

        <!-- Palette sidebar -->
        <div class="space-y-4">
          <QuestionPalette
            :total="questions.length"
            :current-index="currentIndex"
            :answered-map="answers"
            @jump="currentIndex = $event"
          />

          <button @click="showConfirm = true" :disabled="submitted"
            class="btn-danger w-full">
            交卷
          </button>
        </div>
      </div>

      <!-- Navigation -->
      <div class="flex justify-between">
        <button @click="currentIndex--" :disabled="currentIndex === 0"
          class="btn-secondary text-sm">← 上一题</button>
        <button @click="currentIndex++" :disabled="currentIndex >= questions.length - 1"
          class="btn-secondary text-sm">下一题 →</button>
      </div>
    </template>

    <!-- Confirm submit modal (outside v-if chain to not break it) -->
    <teleport to="body">
      <transition name="fade">
        <div v-if="showConfirm" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div class="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center">
            <div class="text-4xl mb-3">⚠️</div>
            <h3 class="text-lg font-bold text-gray-800 mb-2">确认交卷？</h3>
            <p class="text-sm text-gray-500 mb-2">
              已答 {{ answeredCount }} / {{ questions.length }} 题
            </p>
            <p v-if="unansweredCount > 0" class="text-sm text-red-500 mb-4">
              还有 {{ unansweredCount }} 题未作答
            </p>
            <div class="flex space-x-3">
              <button @click="showConfirm = false" class="flex-1 btn-secondary">继续答题</button>
              <button @click="submitExam" class="flex-1 btn-danger">确认交卷</button>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import QuestionCard from '../components/QuestionCard.vue'
import ProgressBar from '../components/ProgressBar.vue'
import QuestionPalette from '../components/QuestionPalette.vue'
import SessionTimer from '../components/SessionTimer.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const sessionId = computed(() => route.params.id)

const loading = ref(true)
const error = ref('')
const questions = ref([])
const answers = ref({})
const submitted = ref(false)
const currentIndex = ref(0)
const showConfirm = ref(false)
const timeLimit = ref(1800)

const answeredCount = computed(() => Object.keys(answers.value).length)
const unansweredCount = computed(() => questions.value.length - answeredCount.value)

onMounted(async () => {
  try {
    // Try to restore from sessionStorage
    const stored = sessionStorage.getItem(`exam_${sessionId.value}`)
    if (stored) {
      questions.value = JSON.parse(stored)
      timeLimit.value = parseInt(sessionStorage.getItem(`exam_${sessionId.value}_time`) || '1800')
      loading.value = false
      return
    }

    // Fallback: fetch session
    const res = await api.getSession(sessionId.value)
    if (res.data.answers && res.data.answers.length > 0) {
      questions.value = res.data.answers.map(a => ({
        id: a.question_id,
        type: a.type,
        question_text: a.question_text,
        options: a.options,
      }))
      // Restore submitted answers
      const ans = {}
      res.data.answers.forEach((a, i) => {
        if (a.user_answer) ans[i] = a.user_answer
      })
      answers.value = ans
    }
    if (res.data.time_limit) timeLimit.value = res.data.time_limit
    loading.value = false
  } catch (e) {
    error.value = '加载考试失败'
    loading.value = false
  }
})

async function handleSelect(answer) {
  if (submitted.value) return
  answers.value = { ...answers.value, [currentIndex.value]: answer }

  try {
    await api.submitAnswer(sessionId.value, {
      question_id: questions.value[currentIndex.value].id,
      user_answer: answer,
    })
  } catch (e) {
    console.error('Submit failed:', e)
  }
}

async function submitExam() {
  showConfirm.value = false
  submitted.value = true
  try {
    await api.finishSession(sessionId.value, { duration_seconds: 0 })
  } catch (e) {
    console.error('Finish failed:', e)
  }
  sessionStorage.removeItem(`exam_${sessionId.value}`)
  sessionStorage.removeItem('activeExamSessionId')
  router.push(`/exam/${sessionId.value}/result`)
}

function handleTimeout() {
  submitExam()
}
</script>
