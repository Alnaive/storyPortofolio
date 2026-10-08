import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import TimelinePageView from '../views/TimelinePageView.vue';
import AboutView from '../views/AboutView.vue';
import CVView from '../views/CVView.vue';
import ProjectView from '../views/ProjectView.vue';
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/story/:id',
    name: 'story-detail',
    component: HomeView
  },
  {
    path: '/timeline',
    name: 'timeline',
    component: TimelinePageView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  },
  {
    path: '/cv',
    name: 'cv',
    component: CVView
  },
  {
    path: '/project',
    name: 'project',
    component: ProjectView
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0, behavior: 'smooth' };
  }
});

export default router;
