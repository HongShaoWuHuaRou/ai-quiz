<template>
  <div class="w-full">
    <div class="flex justify-between items-center mb-1.5 text-xs text-gray-500">
      <span>进度</span>
      <span>{{ current }} / {{ total }}</span>
    </div>
    <div class="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
      <div
        class="h-full bg-primary-500 rounded-full progress-fill"
        :style="{ width: percentage + '%' }"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  current: { type: Number, default: 0 },
  total: { type: Number, default: 1 },
})

const percentage = computed(() => {
  if (props.total <= 0) return 0
  return Math.round((props.current / props.total) * 100)
})
</script>
