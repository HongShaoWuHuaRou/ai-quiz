import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { title: 'AI知识刷题' }
  },
  {
    path: '/questions',
    name: 'questions',
    component: () => import('../views/QuestionBankView.vue'),
    meta: { title: '题库浏览' }
  },
  {
    path: '/practice',
    name: 'practice-setup',
    component: () => import('../views/PracticeView.vue'),
    meta: { title: '练习模式' }
  },
  {
    path: '/practice/:id',
    name: 'practice-session',
    component: () => import('../views/PracticeSessionView.vue'),
    meta: { title: '练习中' }
  },
  {
    path: '/exam',
    name: 'exam-setup',
    component: () => import('../views/ExamSetupView.vue'),
    meta: { title: '考试设置' }
  },
  {
    path: '/exam/:id',
    name: 'exam-session',
    component: () => import('../views/ExamSessionView.vue'),
    meta: { title: '考试中' }
  },
  {
    path: '/exam/:id/result',
    name: 'exam-result',
    component: () => import('../views/ExamResultView.vue'),
    meta: { title: '考试结果' }
  },
  {
    path: '/wrong-book',
    name: 'wrong-book',
    component: () => import('../views/WrongBookView.vue'),
    meta: { title: '错题本' }
  },
  {
    path: '/stats',
    name: 'stats',
    component: () => import('../views/StatsView.vue'),
    meta: { title: '学习统计' }
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || 'AI知识刷题系统'
})

export default router
