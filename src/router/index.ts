import { createRouter, createWebHistory } from 'vue-router'
import UploadView from '@/views/UploadView.vue'
import QuestionnaireView from '@/views/QuestionnaireView.vue'
import BlindTestView from '@/views/BlindTestView.vue'
import ResultsView from '@/views/ResultsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/upload',
    },
    {
      path: '/upload',
      name: 'upload',
      component: UploadView,
      meta: { title: 'Upload', step: 1 },
    },
    {
      path: '/questionnaire',
      name: 'questionnaire',
      component: QuestionnaireView,
      meta: { title: 'Questionnaire', step: 2 },
    },
    {
      path: '/blind-test',
      name: 'blind-test',
      component: BlindTestView,
      meta: { title: 'Blind Test', step: 3 },
    },
    {
      path: '/results',
      name: 'results',
      component: ResultsView,
      meta: { title: 'Results', step: 4 },
    },
  ],
})

export default router
