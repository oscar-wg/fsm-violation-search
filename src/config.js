import { createRouter, createWebHistory } from 'vue-router'
import { createI18n } from 'vue-i18n'
import i18nLocales from './i18n'
import { routes } from './routes'

const mappedRoutes = routes.map(route => {
  if (route.redirect) {
    return {
      path: route.path,
      redirect: route.redirect
    }
  }

  return {
    path: route.path,
    name: route.name,
    component: () => import(`./pages/${route.page}.vue`)
  }
})

export const currentLang = i18nLocales.zhTW
export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: 'zhTW',
  fallbackLocale: 'zhTW',
  messages: i18nLocales
})

export const router = createRouter({
  history: createWebHistory(),
  routes: mappedRoutes
})

