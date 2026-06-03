<template>
  <div class="space-y-2.5">
    <!-- Single choice options -->
    <template v-if="type === 'single'">
      <button
        v-for="(opt, idx) in options"
        :key="idx"
        @click="!disabled && $emit('select', optLabel(idx))"
        :disabled="disabled"
        class="w-full text-left px-4 py-3 rounded-lg border-2 transition-all duration-200"
        :class="optionClass(optLabel(idx))"
      >
        <span class="inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold mr-3"
          :class="optionBadgeClass(optLabel(idx))">
          {{ optLabel(idx) }}
        </span>
        <span class="text-sm md:text-base">{{ stripLabel(opt) }}</span>
      </button>
    </template>

    <!-- True/False options -->
    <template v-else-if="type === 'truefalse'">
      <div class="grid grid-cols-2 gap-3">
        <button
          v-for="(opt, idx) in options"
          :key="idx"
          @click="!disabled && $emit('select', opt === '对' ? '对' : '错')"
          :disabled="disabled"
          class="px-4 py-4 rounded-lg border-2 transition-all duration-200 text-center"
          :class="optionClass(opt === '对' ? '对' : '错')"
        >
          <span class="text-2xl mb-1 block">{{ opt === '对' ? '✅' : '❌' }}</span>
          <span class="text-sm font-medium">{{ opt }}</span>
        </button>
      </div>
    </template>
  </div>
</template>

<script setup>
const props = defineProps({
  type: { type: String, required: true },
  options: { type: Array, default: () => [] },
  selected: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  showResult: { type: Boolean, default: false },
  correctAnswer: { type: String, default: null },
})

defineEmits(['select'])

const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

function optLabel(idx) {
  return labels[idx] || String(idx)
}

function stripLabel(opt) {
  // Remove "A. " prefix if present
  return String(opt).replace(/^[A-H]\.\s*/, '')
}

function isSelected(label) {
  return props.selected?.trim().toUpperCase() === label?.toUpperCase()
}

function isCorrectAnswer(label) {
  if (!props.showResult || !props.correctAnswer) return false
  if (props.type === 'single') {
    return props.correctAnswer.trim().toUpperCase() === label?.toUpperCase()
  }
  if (props.type === 'truefalse') {
    return props.correctAnswer === label
  }
  return false
}

function optionClass(label) {
  if (!props.showResult && !props.disabled) {
    return isSelected(label)
      ? 'border-primary-500 bg-primary-50 text-primary-700'
      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
  }
  if (props.showResult) {
    if (isCorrectAnswer(label)) return 'border-green-500 bg-green-50 text-green-700'
    if (isSelected(label) && !isCorrectAnswer(label)) return 'border-red-500 bg-red-50 text-red-700'
    return 'border-gray-100 text-gray-400'
  }
  return 'border-gray-200 text-gray-500'
}

function optionBadgeClass(label) {
  if (props.showResult) {
    if (isCorrectAnswer(label)) return 'bg-green-500 text-white'
    if (isSelected(label) && !isCorrectAnswer(label)) return 'bg-red-500 text-white'
    return 'bg-gray-200 text-gray-500'
  }
  if (isSelected(label)) return 'bg-primary-500 text-white'
  return 'bg-gray-100 text-gray-600'
}
</script>
