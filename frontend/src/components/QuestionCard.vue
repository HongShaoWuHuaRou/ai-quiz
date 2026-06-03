<template>
  <div class="card">
    <!-- Question header -->
    <div class="flex items-start justify-between mb-4">
      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
        :class="typeBadgeClass">
        {{ typeLabel }}
      </span>
      <slot name="question-number">
        <span v-if="questionNumber" class="text-sm text-gray-400">{{ questionNumber }}</span>
      </slot>
    </div>

    <!-- Question text -->
    <div class="text-base md:text-lg font-medium text-gray-900 mb-6 leading-relaxed">
      {{ question.question_text }}
    </div>

    <!-- Options -->
    <OptionSelector
      v-if="question.type !== 'fillblank'"
      :type="question.type"
      :options="question.options || []"
      :disabled="disabled"
      :selected="selectedAnswer"
      :correct-answer="showCorrect ? correctAnswer : null"
      :show-result="showResult"
      @select="$emit('select', $event)"
    />

    <!-- Fill in blank input -->
    <div v-else class="space-y-3">
      <input
        v-model="fillAnswer"
        type="text"
        :disabled="disabled"
        :placeholder="'请输入答案...'"
        class="input-field text-center"
        @keyup.enter="$emit('select', fillAnswer)"
      />
      <button
        v-if="!disabled"
        @click="$emit('select', fillAnswer)"
        :disabled="!fillAnswer.trim()"
        class="btn-primary w-full"
      >
        确认答案
      </button>
    </div>

    <!-- Correct answer display -->
    <div v-if="showCorrect" class="mt-4 p-3 rounded-lg" :class="isCorrect ? 'bg-green-50' : 'bg-red-50'">
      <div class="text-sm font-medium" :class="isCorrect ? 'text-green-700' : 'text-red-700'">
        {{ isCorrect ? '✓ 回答正确' : '✗ 回答错误' }}
      </div>
      <div v-if="!isCorrect" class="text-sm mt-1 text-gray-600">
        正确答案：<span class="font-medium text-gray-900">{{ correctAnswer }}</span>
      </div>
    </div>

    <!-- Explanation -->
    <div v-if="showCorrect && question.explanation" class="mt-3 p-3 rounded-lg bg-blue-50">
      <div class="text-sm text-blue-800">
        <span class="font-medium">📖 解析：</span>{{ question.explanation }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import OptionSelector from './OptionSelector.vue'

const props = defineProps({
  question: { type: Object, required: true },
  selectedAnswer: { type: String, default: '' },
  correctAnswer: { type: String, default: '' },
  showCorrect: { type: Boolean, default: false },
  showResult: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  questionNumber: { type: String, default: '' },
})

defineEmits(['select'])

const fillAnswer = ref(props.selectedAnswer || '')

watch(() => props.selectedAnswer, (v) => { fillAnswer.value = v || '' })

const typeLabel = computed(() => {
  const map = { single: '单选题', truefalse: '判断题', fillblank: '填空题' }
  return map[props.question.type] || props.question.type
})

const typeBadgeClass = computed(() => ({
  single: 'bg-blue-100 text-blue-700',
  truefalse: 'bg-amber-100 text-amber-700',
  fillblank: 'bg-purple-100 text-purple-700',
}[props.question.type] || 'bg-gray-100 text-gray-700'))

const isCorrect = computed(() => {
  if (!props.showCorrect) return null
  return props.selectedAnswer?.trim().toLowerCase() === props.correctAnswer?.trim().toLowerCase()
})
</script>
