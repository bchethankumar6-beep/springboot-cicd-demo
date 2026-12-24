
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [apiStatus, setApiStatus] = useState('Checking')
  const [healthStatus, setHealthStatus] = useState('Checking')

  useEffect(() => {
    fetch('/api/hello')
      .then((response) => {
        if (!response.ok) throw new Error('API unavailable')
        return response.json()
      })
      .then((data) => {
        setMessage(data.message)
        setApiStatus('Connected')
      })
      .catch(() => {
        setApiStatus('Disconnected')
        setMessage('Unable to connect to backend')
      })

    fetch('/actuator/health')
      .then((response) => {
        if (!response.ok) throw new Error('Health check failed')
        return response.json()
      })
      .then((data) => {
        setHealthStatus(data.status)
      })
      .catch(() => {
        setHealthStatus('DOWN')
      })
  }, [])

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>DevOps<span>Hub</span></h2>
        <p className="menu-title">MAIN MENU</p>
        <nav>
          <a className="active" href="#overview">Overview</a>
          <a href="#services">Services</a>
          <a href="#technology">Technology Stack</a>
        </nav>
        <div className="sidebar-footer">Full Stack DevOps Project</div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">APPLICATION MONITORING</p>
            <h1>Dashboard Overview</h1>
          </div>
          <span className="environment">LOCAL ENVIRONMENT</span>
        </header>

        <section id="overview" className="welcome">
          <div>
            <h2>Welcome to DevOpsHub</h2>
            <p>Monitor your React frontend and Spring Boot backend.</p>
          </div>
        </section>

        <section id="services" className="status-grid">
          <article className="status-card">
            <p>Frontend</p>
            <h2>React + Vite</h2>
            <span className="status online">● Running</span>
            <small>Port: 5173</small>
          </article>

          <article className="status-card">
            <p>Backend API</p>
            <h2>Spring Boot</h2>
            <span className={`status ${apiStatus === 'Connected' ? 'online' : apiStatus === 'Checking' ? 'checking' : 'offline'}`}>
              ● {apiStatus}
            </span>
            <small>Port: 8081</small>
          </article>

          <article className="status-card">
            <p>Application Health</p>
            <h2>Actuator</h2>
            <span className={`status ${healthStatus === 'UP' ? 'online' : healthStatus === 'Checking' ? 'checking' : 'offline'}`}>
              ● {healthStatus}
            </span>
            <small>/actuator/health</small>
          </article>
        </section>

        <section className="panel">
          <h2>Backend API Response</h2>
          <p className="description">Live response from your Spring Boot application.</p>
          <div className="api-response">{message || 'Waiting for API response...'}</div>
        </section>

        <section id="technology" className="panel">
          <h2>Technology Stack</h2>
          <div className="technology-grid">
            <span>Java 21</span>
            <span>Spring Boot</span>
            <span>React</span>
            <span>Vite</span>
            <span>Maven</span>
            <span>Node.js</span>
          </div>
        </section>

        <footer>Full Stack DevOps Project · Development Environment</footer>
      </main>
    </div>
  )
}

export default App
