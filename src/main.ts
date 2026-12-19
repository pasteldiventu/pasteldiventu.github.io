import { ViteSSG } from 'vite-ssg'
import type { RouteRecordRaw } from 'vue-router'
import App from './App.vue'
import './styles/main.css'

const Home = () => import('./pages/HomePage.vue')
const Text = () => import('./pages/TextPage.vue')

const routes: RouteRecordRaw[] = [
  { path: '/', component: Home, meta: { lang: 'pt' } },
  { path: '/en', component: Home, meta: { lang: 'en' } },
  { path: '/texto', component: Text, meta: { lang: 'pt' } },
  { path: '/en/text', component: Text, meta: { lang: 'en' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export const createApp = ViteSSG(App, { routes, scrollBehavior: () => ({ top: 0 }) })
