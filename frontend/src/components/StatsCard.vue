<template>
  <div class="card text-center">
    <div class="text-3xl font-bold" :class="colorClass">{{ value }}{{ suffix }}</div>
    <div class="text-sm text-gray-500 mt-1">{{ label }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], default: 0 },
  suffix: { type: String, default: '' },
  color: { type: String, default: 'primary' },
})

const colorClass = computed(() => ({
  primary: 'text-primary-600',
  success: 'text-green-600',
  danger: 'text-red-500',
  warning: 'text-amber-500',
}[props.color] || 'text-gray-700'))
</script>
