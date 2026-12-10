import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { ModalProvider } from './context/ModalContext.jsx'

export function render() {
  return renderToString(
    <ModalProvider>
      <App />
    </ModalProvider>
  )
}
