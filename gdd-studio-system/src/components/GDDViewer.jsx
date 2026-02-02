import { useState } from 'react'
import './GDDViewer.css'

function GDDViewer({ gddData }) {
  const [activeTab, setActiveTab] = useState('overview')

  const tabs = [
    { id: 'overview', label: 'סקירה כללית', count: gddData.overview.length },
    { id: 'features', label: 'פיצ׳רים', count: gddData.features.length },
    { id: 'entities', label: 'ישויות', count: gddData.entities.length },
    { id: 'breakdown', label: 'פירוק טכני', count: 0 },
    { id: 'tasks', label: 'משימות', count: 0 }
  ]

  return (
    <div className="gdd-viewer">
      <div className="gdd-header">
        <h2>GDD Builder</h2>
        <div className="gdd-actions">
          <button className="btn-icon" title="ייצא ל-Excel">
            📊
          </button>
          <button className="btn-icon" title="אשר הכל">
            ✓
          </button>
        </div>
      </div>

      <div className="gdd-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`gdd-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            {tab.count > 0 && (
              <span className="tab-count">{tab.count}</span>
            )}
          </button>
        ))}
      </div>

      <div className="gdd-content">
        {activeTab === 'overview' && (
          <div className="gdd-section">
            {gddData.overview.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>אין מידע עדיין</h3>
                <p>התחל לספר לי על המשחק שלך בצ׳אט</p>
              </div>
            ) : (
              <div className="gdd-items">
                {gddData.overview.map((item, index) => (
                  <div key={index} className="gdd-item">
                    <div className="item-label">{item.field}</div>
                    <div className="item-value">{item.value}</div>
                    <div className="item-actions">
                      <button className="btn-approve">✓</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'features' && (
          <div className="gdd-section">
            {gddData.features.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">⚡</div>
                <h3>אין פיצ׳רים עדיין</h3>
                <p>הפיצ׳רים יופיעו כאן כשנתחיל לבנות את ה-GDD</p>
              </div>
            ) : (
              <div className="gdd-items">
                {gddData.features.map((feature, index) => (
                  <div key={index} className="gdd-item feature-item">
                    <div className="feature-number">#{feature.number}</div>
                    <div className="feature-content">
                      <div className="feature-name">{feature.name}</div>
                      <div className="feature-description">{feature.description}</div>
                    </div>
                    <div className="item-actions">
                      <button className="btn-approve">✓</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'breakdown' && (
          <div className="gdd-section">
            <div className="empty-state">
              <div className="empty-icon">🔧</div>
              <h3>הפירוק הטכני יופיע כאן</h3>
              <p>לאחר שנסיים את ה-GDD, נפרק את הפיצ׳רים לרכיבים אטומיים</p>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="gdd-section">
            <div className="empty-state">
              <div className="empty-icon">✓</div>
              <h3>המשימות יופיעו כאן</h3>
              <p>עץ המשימות יווצר אוטומטית מהפירוק הטכני</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default GDDViewer
