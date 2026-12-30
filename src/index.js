import { createApp } from 'vue'
import axios from 'axios'
import Material from './material'
import './styles/vue-material/vue-material.min.css'
import './styles/vue-material/theme/default.css'

import App from './App.vue'
import { i18n, router } from './config'
import store from './store'

const app = createApp(App)

app.config.globalProperties.$http = axios
app.use(router)
app.use(store)
app.use(i18n)
app.use(Material)

router.isReady().then(() => {
  app.mount('#app')
})
