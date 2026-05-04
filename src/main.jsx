import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index-use-ref.css'
import Timer from './components/simple-timer/Timer'
// import App from './App.jsx
//  import AppUseRef   from './AppUseRef'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <AppUseRef /> */}
    <Timer />
  </StrictMode>,
)
