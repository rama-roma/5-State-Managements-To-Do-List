import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { Provider } from 'react-redux'
import { store } from './store/redux/store/store'
import TodoProvider from './store/context/todoContext'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <Provider store={store}>
    <TodoProvider>
      <App />
    </TodoProvider>
  </Provider>
  </StrictMode>,
)
