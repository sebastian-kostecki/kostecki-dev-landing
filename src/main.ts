import { createApp } from 'vue'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/work-sans'
import App from './App.vue'
import router from './router'
import { registerIcons } from './icons'
import './assets/main.css'

registerIcons()

// The language comes from the address (a router guard), so mount only after the first
// navigation has resolved: the app never renders once in the wrong language.
const app = createApp(App).use(router)
void router.isReady().then(() => app.mount('#app'))
