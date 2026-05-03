import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

import 'aos/dist/aos.css'
import AOS from 'aos'

AOS.init()

createApp(App).mount('#app')
