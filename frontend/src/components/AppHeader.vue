<template>
  <header class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
    <div class="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
      <!-- Logo -->
      <router-link to="/" class="flex items-center space-x-2 text-lg font-bold text-primary-700">
        <span class="text-2xl">🧠</span>
        <span class="hidden xs:inline">AI知识刷题</span>
      </router-link>

      <!-- Desktop nav -->
      <nav class="hidden md:flex items-center space-x-1">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="px-3 py-2 rounded-lg text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
          active-class="text-primary-700 bg-primary-50 font-medium"
          :exact-active-class="item.exact ? 'text-primary-700 bg-primary-50 font-medium' : ''"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <!-- Mobile menu button (optional for extra pages not in bottom nav) -->
      <div class="flex md:hidden items-center space-x-2">
        <router-link to="/questions" class="text-sm text-gray-500 px-2 py-1">
          题库
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
const navItems = [
  { path: '/', label: '首页', exact: true },
  { path: '/questions', label: '题库', exact: false },
  { path: '/practice', label: '练习', exact: false },
  { path: '/exam', label: '考试', exact: false },
  { path: '/wrong-book', label: '错题本', exact: false },
  { path: '/stats', label: '统计', exact: false },
]
</script>
