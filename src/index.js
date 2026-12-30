import Vue from 'vue'
import { sync } from 'vuex-router-sync'
import VueMaterial from 'vue-material'
import 'vue-material/dist/vue-material.min.css'
import 'vue-material/dist/theme/default.css'

import App from './App.vue'
import { i18n, router } from './config'
import store from './store'
import './components'

Vue.config.productionTip = false
Vue.use(VueMaterial)

Vue.material.locale.dateFormat = 'YYYY/MM/DD'

Vue.material = {
  ...Vue.material,
  locale: {
    ...Vue.material.locale,
    dateFormat: 'YYYY/MM/DD',
    firstDayOfAWeek: 1
  }
}

sync(store, router)

document.addEventListener('DOMContentLoaded', () => {
  const app = new Vue({
    name: 'Root',
    router,
    store,
    i18n,
    render: mount => mount(App)
  })

  router.onReady(() => {
    app.$mount('#app')
  })
})
