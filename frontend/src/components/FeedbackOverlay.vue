<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="visible" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6" @click.self="$emit('close')">
        <div class="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-center transform scale-100">
          <!-- Icon -->
          <div class="text-5xl mb-4">{{ isCorrect ? '🎉' : '😞' }}</div>
          <h3 class="text-xl font-bold mb-2" :class="isCorrect ? 'text-green-600' : 'text-red-500'">
            {{ isCorrect ? '回答正确！' : '回答错误' }}
          </h3>

          <!-- Correct answer for wrong -->
          <div v-if="!isCorrect" class="mb-3">
            <p class="text-sm text-gray-500">正确答案</p>
            <p class="text-lg font-semibold text-gray-900">{{ correctAnswer }}</p>
          </div>

          <!-- Explanation -->
          <div v-if="explanation" class="text-sm text-gray-600 mb-5 text-left bg-blue-50 rounded-lg p-3">
            <span class="font-medium text-blue-700">📖 解析：</span>{{ explanation }}
          </div>

          <button @click="$emit('close')" class="btn-primary w-full">
            {{ nextLabel }}
          </button>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
defineProps({
  visible: { type: Boolean, default: false },
  isCorrect: { type: Boolean, default: false },
  correctAnswer: { type: String, default: '' },
  explanation: { type: String, default: '' },
  nextLabel: { type: String, default: '下一题' },
})

defineEmits(['close'])
</script>
