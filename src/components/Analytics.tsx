import { useState, useEffect } from 'react'
import { analyticsAPI } from '../services/api'
import './Analytics.css'

function Analytics() {
  const [dashboard, setDashboard] = useState<any>(null)
  const [trends, setTrends] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [days, setDays] = useState(30)

  useEffect(() => {
    loadDashboard()
    loadTrends()
  }, [days])

  const loadDashboard = async () => {
    try {
      const response = await analyticsAPI.getDashboard()
      if (response.success) {
        setDashboard(response.data)
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard')
    } finally {
      setLoading(false)
    }
  }

  const loadTrends = async () => {
    try {
      const response = await analyticsAPI.getTrends(days)
      if (response.success) {
        setTrends(response.data)
      }
    } catch (err: any) {
      console.error('Failed to load trends:', err)
    }
  }

  if (loading) {
    return <div className="loading">Loading analytics...</div>
  }

  if (error) {
    return <div className="error-message">{error}</div>
  }

  if (!dashboard) {
    return <div className="empty-state">No data available</div>
  }

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h1>📈 Analytics Dashboard</h1>
        <div className="days-selector">
          <label>Trend Period:</label>
          <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Predictions</h3>
          <div className="stat-value">{dashboard.overview.total}</div>
        </div>

        <div className="stat-card">
          <h3>Regular Gamers</h3>
          <div className="stat-value">{dashboard.overview.regularGamers}</div>
          <div className="stat-percentage">
            {dashboard.overview.regularGamerPercentage}%
          </div>
        </div>

        <div className="stat-card highlight">
          <h3>E-Sports Recommended</h3>
          <div className="stat-value">{dashboard.overview.esportsRecommended}</div>
          <div className="stat-percentage">
            {dashboard.overview.esportsPercentage}%
          </div>
        </div>

        <div className="stat-card">
          <h3>Avg Gaming Days/Week</h3>
          <div className="stat-value">{dashboard.overview.averageGamingDays}</div>
        </div>

        <div className="stat-card">
          <h3>Recent Predictions</h3>
          <div className="stat-value">{dashboard.overview.recentPredictions}</div>
          <div className="stat-label">Last 7 days</div>
        </div>

        <div className="stat-card">
          <h3>Avg Confidence</h3>
          <div className="stat-value">
            {dashboard.confidence.avgConfidence
              ? dashboard.confidence.avgConfidence.toFixed(1)
              : 0}%
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Top Game Genres</h3>
          <div className="chart-content">
            {dashboard.genreDistribution.map((item: any, index: number) => (
              <div key={index} className="chart-item">
                <div className="chart-label">{item._id}</div>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(item.count / dashboard.overview.total) * 100}%`,
                    }}
                  >
                    {item.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Platform Distribution</h3>
          <div className="chart-content">
            {dashboard.platformDistribution.map((item: any, index: number) => (
              <div key={index} className="chart-item">
                <div className="chart-label">{item._id}</div>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(item.count / dashboard.overview.total) * 100}%`,
                    }}
                  >
                    {item.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Esports Viewing Habits</h3>
          <div className="chart-content">
            {dashboard.esportsDistribution.map((item: any, index: number) => (
              <div key={index} className="chart-item">
                <div className="chart-label">{item._id}</div>
                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      width: `${(item.count / dashboard.overview.total) * 100}%`,
                    }}
                  >
                    {item.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {trends.length > 0 && (
        <div className="trends-card">
          <h3>Trends Over Time</h3>
          <div className="trends-table">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Regular Gamers</th>
                  <th>E-Sports Recommended</th>
                </tr>
              </thead>
              <tbody>
                {trends.map((trend, index) => (
                  <tr key={index}>
                    <td>{trend._id}</td>
                    <td>{trend.total}</td>
                    <td>{trend.regularGamers}</td>
                    <td>{trend.esportsRecommended}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default Analytics

