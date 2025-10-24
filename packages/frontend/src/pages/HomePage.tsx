import React from 'react'
import { observer } from 'mobx-react-lite'
import { Card, Button, Space, Toast } from 'antd-mobile'
import { useStore } from '../stores/StoreContext'

const HomePage = observer(() => {
  const rootStore = useStore()

  const handleButtonClick = () => {
    Toast.show('欢迎使用移动端Web应用！')
  }

  return (
    <div className="home-page">
      <Card className="welcome-card">
        <Card.Header title="欢迎使用移动端Web应用" />
        <Card.Body>
          <p>这是一个基于 React + Antd Mobile + MobX 的移动端应用</p>
          <p>技术栈：</p>
          <ul>
            <li>React 18</li>
            <li>TypeScript</li>
            <li>Antd Mobile</li>
            <li>MobX</li>
            <li>Vite</li>
          </ul>
        </Card.Body>
      </Card>

      <Space className="action-buttons" direction="vertical" block>
        <Button color="primary" block onClick={handleButtonClick}>
          点击测试
        </Button>
        <Button block onClick={() => Toast.show('开发环境正常工作')}>
          环境检查
        </Button>
      </Space>
    </div>
  )
})

export default HomePage