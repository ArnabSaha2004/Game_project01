import { useState, useEffect } from 'react'
import { predictionsAPI } from '../services/api'
import './History.css'

interface Prediction {
  _id: string
  studentName: string
  studentId?: string
  gameGenreTop1: string
  gamingPlatformTop1: string
  isRegularGamer: boolean
  recommendedForEsports: boolean
  confidence: number
  createdAt: string
}

function History() {
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState({
    isRegularGamer: '',
    recommendedForEsports: '',
    search: '',
  })
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0,
  })

  useEffect(() => {
    loadPredictions()
  }, [filters, pagination.page])

  const loadPredictions = async () => {
    setLoading(true)
    setError(null)
    try {
      const params: any = {
        page: pagination.page,
        limit: pagination.limit,
      }

      if (filters.isRegularGamer !== '') {
        params.isRegularGamer = filters.isRegularGamer === 'true'
      }

      if (filters.recommendedForEsports !== '') {
        params.recommendedForEsports = filters.recommendedForEsports === 'true'
      }

      if (filters.search) {
        params.search = filters.search
      }

      const response = await predictionsAPI.getAll(params)
      if (response.success) {
        setPredictions(response.data)
        setPagination((prev) => ({
          ...prev,
          total: response.pagination.total,
          pages: response.pagination.pages,
        }))
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load predictions')
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    setPagination((prev) => ({ ...prev, page: 1 }))
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this prediction?')) {
      return
    }

    try {
      await predictionsAPI.delete(id)
      loadPredictions()
    } catch (err: any) {
      alert('Failed to delete prediction: ' + err.message)
    }
  }

  return (
    <div className="history-container">
      <div className="history-header">
        <h1>📊 Prediction History</h1>
        <p>View and manage all predictions</p>
      </div>

      <div className="history-filters">
        <input
          type="text"
          placeholder="Search by student name..."
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          className="search-input"
        />

        <select
          value={filters.isRegularGamer}
          onChange={(e) => handleFilterChange('isRegularGamer', e.target.value)}
        >
          <option value="">All Gamers</option>
          <option value="true">Regular Gamers</option>
          <option value="false">Not Regular Gamers</option>
        </select>

        <select
          value={filters.recommendedForEsports}
          onChange={(e) => handleFilterChange('recommendedForEsports', e.target.value)}
        >
          <option value="">All Recommendations</option>
          <option value="true">E-Sports Recommended</option>
          <option value="false">Not Recommended</option>
        </select>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading predictions...</div>
      ) : predictions.length === 0 ? (
        <div className="empty-state">No predictions found</div>
      ) : (
        <>
          <div className="predictions-table">
            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Genre</th>
                  <th>Platform</th>
                  <th>Status</th>
                  <th>Confidence</th>
                  <th>E-Sports</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((pred) => (
                  <tr key={pred._id}>
                    <td>{pred.studentName}</td>
                    <td>{pred.gameGenreTop1}</td>
                    <td>{pred.gamingPlatformTop1}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          pred.isRegularGamer ? 'regular' : 'not-regular'
                        }`}
                      >
                        {pred.isRegularGamer ? '✅ Regular' : '❌ Not Regular'}
                      </span>
                    </td>
                    <td>{pred.confidence}%</td>
                    <td>
                      {pred.recommendedForEsports ? (
                        <span className="esports-badge">🏆</span>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td>{new Date(pred.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(pred._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              disabled={pagination.page === 1}
              onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
            >
              Previous
            </button>
            <span>
              Page {pagination.page} of {pagination.pages} ({pagination.total} total)
            </span>
            <button
              disabled={pagination.page >= pagination.pages}
              onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default History

