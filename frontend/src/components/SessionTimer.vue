<template>
  <div class="flex items-center space-x-2">
    <svg class="w-5 h-5 flex-shrink-0" :class="iconColor" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <span class="font-mono text-lg font-bold" :class="timeColor">
      {{ formatted }}
    </span>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  initialSeconds: { type: Number, required: true },
  running: { type: Boolean, default: true },
})

const emit = defineEmits(['timeout', 'tick'])

const remaining = ref(props.initialSeconds)
let interval = null
let startTime = null

function startTimer() {
  startTime = Date.now()
  interval = setInterval(() => {
    if (!props.running) return
    const elapsed = Math.floor((Date.now() - startTime) / 1000)
    remaining.value = Math.max(0, props.initialSeconds - elapsed)
    emit('tick', remaining.value)
    if (remaining.value <= 0) {
      clearInterval(interval)
      emit('timeout')
    }
  }, 100)
}

onMounted(() => {
  remaining.value = props.initialSeconds
  if (props.running) startTimer()
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
})

watch(() => props.running, (v) => {
  if (v && !interval) startTimer()
  if (!v && interval) { clearInterval(interval); interval = null }
})

const formatted = computed(() => {
  const m = Math.floor(remaining.value / 60)
  const s = remaining.value % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})

const timeColor = computed(() => {
  if (remaining.value <= 60) return 'text-red-500 timer-danger'
  if (remaining.value <= 300) return 'text-amber-500'
  return 'text-gray-700'
})

const iconColor = computed(() => {
  if (remaining.value <= 60) return 'text-red-500'
  if (remaining.value <= 300) return 'text-amber-500'
  return 'text-gray-400'
})
</script>
