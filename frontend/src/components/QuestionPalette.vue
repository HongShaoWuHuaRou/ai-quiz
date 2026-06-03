<template>
  <div class="bg-white rounded-xl border border-gray-200 p-4">
    <h4 class="text-sm font-medium text-gray-700 mb-3">答题卡</h4>
    <div class="grid grid-cols-5 md:grid-cols-10 gap-2">
      <button
        v-for="i in total"
        :key="i"
        @click="$emit('jump', i - 1)"
        class="w-full aspect-square rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center"
        :class="cellClass(i - 1)"
      >
        {{ i }}
      </button>
    </div>
    <div class="flex items-center justify-center space-x-4 mt-3 text-xs text-gray-500">
      <span class="flex items-center space-x-1">
        <span class="w-3 h-3 rounded bg-gray-200 inline-block"></span> 未答
      </span>
      <span class="flex items-center space-x-1">
        <span class="w-3 h-3 rounded bg-primary-500 inline-block"></span> 已答
      </span>
      <span class="flex items-center space-x-1">
        <span class="w-3 h-3 rounded ring-2 ring-primary-400 bg-white inline-block"></span> 当前
      </span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  total: { type: Number, required: true },
  currentIndex: { type: Number, default: 0 },
  answeredMap: { type: Object, default: () => ({}) },
})

defineEmits(['jump'])

function cellClass(idx) {
  const answered = props.answeredMap[idx] !== undefined
  const current = idx === props.currentIndex
  if (current) return 'ring-2 ring-primary-400 bg-primary-50 text-primary-700 font-bold'
  if (answered) return 'bg-primary-500 text-white hover:bg-primary-600'
  return 'bg-gray-100 text-gray-500 hover:bg-gray-200'
}
</script>
