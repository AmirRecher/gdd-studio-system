import { useState } from 'react'
import ChatInterface from './components/ChatInterface'
import ProjectHeader from './components/ProjectHeader'
import GDDViewer from './components/GDDViewer'
import './App.css'

function App() {
  const [currentProject, setCurrentProject] = useState({
    id: 'proj_001',
    name: 'פרויקט חדש',
    status: 'idea'
  })

  const [gddData, setGddData] = useState({
    overview: [],
    features: [],
    entities: []
  })

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: 'שלום! אני כאן לעזור לך לבנות את ה-GDD למשחק שלך. תספר לי על הרעיון?',
      timestamp: new Date()
    }
  ])

  const handleSendMessage = async (message) => {
    // Add user message
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: message,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])

    // Simulate AI response (later will be real API call)
    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: `קיבלתי את זה: "${message}". בואו נתחיל לבנות את ה-GDD...`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])
    }, 1000)
  }

  return (
    <div className="app">
      <ProjectHeader project={currentProject} />
      
      <div className="main-content">
        <div className="chat-section">
          <ChatInterface 
            messages={messages}
            onSendMessage={handleSendMessage}
          />
        </div>
        
        <div className="gdd-section">
          <GDDViewer gddData={gddData} />
        </div>
      </div>
    </div>
  )
}

export default App
