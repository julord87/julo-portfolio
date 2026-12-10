import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ModalProvider } from './context/ModalContext.jsx'
import { LocaleProvider } from './context/LocaleContext.jsx'

const rootEl = document.getElementById('root')
const locale = window.location.pathname.startsWith('/es') ? 'es' : 'en'
const app = (
  <React.StrictMode>
    <LocaleProvider locale={locale}>
      <ModalProvider>
        <App />
      </ModalProvider>
    </LocaleProvider>
  </React.StrictMode>
)

// En produccion el HTML viene prerenderizado: hidratar en vez de re-renderizar
if (rootEl.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootEl, app)
} else {
  ReactDOM.createRoot(rootEl).render(app)
}
