import './ProjectHeader.css'

function ProjectHeader({ project }) {
  const statusColors = {
    idea: '#fbbf24',
    gdd: '#60a5fa',
    breakdown: '#a78bfa',
    implementation: '#34d399',
    demo: '#4ade80',
    production: '#10b981'
  }

  const statusLabels = {
    idea: 'רעיון',
    gdd: 'GDD',
    breakdown: 'פירוק טכני',
    implementation: 'יישום',
    demo: 'דמו',
    production: 'פרודקשן'
  }

  return (
    <header className="project-header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-text">🎮 Weird Dog Games</span>
        </div>
        
        <div className="project-info">
          <h1 className="project-name">{project.name}</h1>
          <div className="status-badge" style={{ 
            backgroundColor: statusColors[project.status] + '20',
            color: statusColors[project.status]
          }}>
            ● {statusLabels[project.status]}
          </div>
        </div>
        
        <div className="header-actions">
          <button className="btn-secondary">הגדרות</button>
        </div>
      </div>
    </header>
  )
}

export default ProjectHeader
