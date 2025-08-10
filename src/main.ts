import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
// Material Design Icons
import '@mdi/font/css/materialdesignicons.css'

// 加载Roboto字体
import WebFontLoader from 'webfontloader'

// PWA 注册
import { registerSW } from 'virtual:pwa-register'

// 注册 Service Worker
const updateSW = registerSW({
  onNeedRefresh() {
    // 当有新版本可用时，可以显示通知或自动更新
    console.log('新版本可用！')
  },
  onOfflineReady() {
    // 当应用可以离线工作时
    console.log('应用已准备好离线工作！')
  },
})
updateSW()

// 加载Roboto字体
WebFontLoader.load({
  google: {
    families: ['Roboto:100,300,400,500,700,900']
  }
})

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light'
  }
})

createApp(App)
  .use(vuetify)
  .mount('#app')