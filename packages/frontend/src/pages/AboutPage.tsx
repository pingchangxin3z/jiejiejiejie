import React from 'react'
import { Card } from 'antd-mobile'

const AboutPage = () => {
  return (
    <div className="about-page">
      <Card>
        <Card.Header title="关于页面" />
        <Card.Body>
          <p>这是一个关于页面示例</p>
          <p>项目使用 pnpm workspace 管理 monorepo</p>
        </Card.Body>
      </Card>
    </div>
  )
}

export default AboutPage