import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider } from 'antd-mobile'
import zhCN from 'antd-mobile/es/locales/zh-CN'
import { RootStore } from './stores/RootStore'
import { StoreContext } from './stores/StoreContext'
import App from './App'
import './styles/index.css'

const rootStore = new RootStore()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StoreContext.Provider value={rootStore}>
      <ConfigProvider locale={zhCN}>
        <App />
      </ConfigProvider>
    </StoreContext.Provider>
  </React.StrictMode>,
)