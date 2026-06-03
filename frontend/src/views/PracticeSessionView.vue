<template>
  <div class="max-w-2xl mx-auto space-y-4">
    <!-- Header bar -->
    <div class="card flex items-center justify-between">
      <button @click="exitPractice" class="text-sm text-gray-500 hover:text-gray-700 px-2 py-1">
        ← 退出练习
      </button>
      <ProgressBar :current="answeredCount" :total="questions.length" class="max-w-[200px]" />
      <span class="text-sm text-gray-500">{{ answeredCount }}/{{ questions.length }}</span>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="py-12">
      <LoadingSpinner text="加载题目..." />
    </div>

    <!-- No questions -->
    <div v-else-if="questions.length === 0" class="card text-center py-12 text-gray-400">
      没有题目
    </div>

    <!-- Question -->
    <template v-else-if="currentIndex < questions.length">
      <QuestionCard
        :key="questions[currentIndex].id"
        :question="questions[currentIndex]"
        :selected-answer="answers[currentIndex] || ''"
        :correct-answer="showResult ? results[currentIndex]?.correct_answer : ''"
        :show-correct="showResult"
        :show-result="showResult"
        :disabled="showResult"
        :question-number="`${currentIndex + 1} / ${questions.length}`"
        @select="handleAnswer"
      />

      <!-- Navigation -->
      <div class="flex justify-between items-center">
        <button @click="currentIndex--" :disabled="currentIndex === 0"
          class="btn-secondary text-sm" :class="{ 'opacity-0 pointer-events-none': currentIndex === 0 }">
          ← 上一题
        </button>

        <span v-if="!showResult" class="text-sm text-gray-400">
          点击选项即确认答案
        </span>

        <button v-if="showResult" @click="nextQuestion"
          class="btn-primary text-sm">
          {{ currentIndex < questions.length - 1 ? '下一题 →' : '查看结果' }}
        </button>
      </div>
    </template>

    <!-- Practice complete -->
    <div v-else class="card text-center space-y-4">
      <div class="text-5xl">🎉</div>
      <h2 class="text-xl font-bold text-gray-800">练习完成！</h2>
      <div class="text-3xl font-bold text-primary-600">{{ correctCount }} / {{ questions.length }}</div>
      <p class="text-sm text-gray-500">
        正确率 {{ Math.round((correctCount / Math.max(questions.length, 1)) * 100) }}%
      </p>
      <div class="flex justify-center space-x-3 pt-4">
        <router-link to="/practice" class="btn-primary">再来一组</router-link>
        <router-link to="/" class="btn-secondary">返回首页</router-link>
      </div>
    </div>

    <!-- Feedback overlay -->
    <FeedbackOverlay
      :visible="feedbackVisible"
      :is-correct="lastFeedback?.is_correct"
      :correct-answer="lastFeedback?.correct_answer"
      :explanation="lastFeedback?.explanation"
      :next-label="currentIndex < questions.length - 1 ? '下一题' : '查看结果'"
      @close="closeFeedback"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import QuestionCard from '../components/QuestionCard.vue'
import ProgressBar from '../components/ProgressBar.vue'
import FeedbackOverlay from '../components/FeedbackOverlay.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const sessionId = computed(() => route.params.id)

const loading = ref(true)
const questions = ref([])
const answers = ref({})
const results = ref({})
const showResult = ref(false)
const currentIndex = ref(0)
const feedbackVisible = ref(false)
const lastFeedback = ref(null)

const answeredCount = computed(() => Object.keys(answers.value).length)
const correctCount = computed(() => Object.values(results.value).filter(r => r.is_correct).length)

onMounted(async () => {
  try {
    // First try sessionStorage
    const stored = sessionStorage.getItem(`practice_${sessionId.value}`)
    if (stored) {
      questions.value = JSON.parse(stored)
      loading.value = false
      return
    }

    // Fallback: fetch session (for restored/reloaded sessions)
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
        if (a.user_answer) {
          ans[i] = a.user_answer
          results.value[i] = {
            correct_answer: a.correct_answer,
            is_correct: a.is_correct,
            explanation: a.explanation,
          }
        }
      })
      answers.value = ans
    }
    if (questions.value.length === 0) {
      router.replace('/practice')
      return
    }
  } catch (e) {
    console.error('Failed to load session:', e)
    router.replace('/practice')
  } finally {
    loading.value = false
  }
})

async function handleAnswer(answer) {
  if (showResult.value) return

  const qid = questions.value[currentIndex.value].id
  answers.value = { ...answers.value, [currentIndex.value]: answer }

  try {
    const res = await api.submitAnswer(sessionId.value, {
      question_id: qid,
      user_answer: answer,
    })
    results.value = {
      ...results.value,
      [currentIndex.value]: {
        correct_answer: res.data.correct_answer,
        is_correct: res.data.is_correct,
        explanation: res.data.explanation,
      }
    }
    showResult.value = true
    lastFeedback.value = {
      is_correct: res.data.is_correct,
      correct_answer: res.data.correct_answer,
      explanation: res.data.explanation,
    }
    feedbackVisible.value = true
  } catch (e) {
    console.error('Submit failed:', e)
  }
}

function closeFeedback() {
  feedbackVisible.value = false
  nextQuestion()
}

function nextQuestion() {
  showResult.value = false
  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++
  } else {
    currentIndex.value = questions.value.length // trigger complete view
    finishSession()
  }
}

async function finishSession() {
  try {
    await api.finishSession(sessionId.value, {
      duration_seconds: 0,
    })
  } catch (e) {
    console.error('Finish failed:', e)
  }
  // Clean up session storage
  sessionStorage.removeItem(`practice_${sessionId.value}`)
}

function exitPractice() {
  sessionStorage.removeItem(`practice_${sessionId.value}`)
  router.push('/practice')
}
</script>
