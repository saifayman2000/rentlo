import '@/assets/style.scss'
import 'primeicons/primeicons.css'
import "@fortawesome/fontawesome-free/css/all.min.css";

import PrimeVue from 'primevue/config';
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import router from './router'
import Aura from '@primeuix/themes/aura';
import App from './App.vue'


const app = createApp(App)
app.use(PrimeVue, { theme: { preset: Aura, options: { darkModeSelector: '.dark' } } })
app.use(router)
app.use(createPinia())
app.mount('#app')