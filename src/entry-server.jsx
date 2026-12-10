import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { ModalProvider } from './context/ModalContext.jsx'
import { LocaleProvider } from './context/LocaleContext.jsx'

export function render(locale = 'en') {
  return renderToString(
    <LocaleProvider locale={locale}>
      <ModalProvider>
        <App />
      </ModalProvider>
    </LocaleProvider>
  )
}
