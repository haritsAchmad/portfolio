import { createApp } from 'vue'
import { inject } from '@vercel/analytics'
import './style.css'
import { trackPageView } from './analytics'
import { startPresence } from './presence'

export const start = (component) => {
  inject()
  createApp(component).mount('#app')
  trackPageView().then(startPresence)
}
