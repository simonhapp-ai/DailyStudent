import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Capacitor } from '@capacitor/core'
import { SplashScreen } from '@capacitor/splash-screen'
import './index.css'
import { App } from './app/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Die alte iPhone-App ist eine Hülle um diese Website. Sie zeigt ihr Startbild
// so lange, bis die Seite es wegnimmt. Ohne diese Zeile bliebe sie darauf stehen.
if (Capacitor.isNativePlatform()) {
  void SplashScreen.hide()
}
