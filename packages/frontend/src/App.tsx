import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { Layout } from 'antd-mobile'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import './App.css'

const { Content } = Layout

const App = observer(() => {
  return (
    <Router>
      <Layout className="app-layout">
        <Content className="app-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  )
})

export default App