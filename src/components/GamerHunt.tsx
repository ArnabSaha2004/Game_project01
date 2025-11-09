import { useState } from 'react'
import { GamerPredictor, GamerFeatures, PredictionResult } from '../ml/GamerPredictor'
import { predictionsAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import './GamerHunt.css'

function GamerHunt() {
  const { isAuthenticated } = useAuth()
  const [studentName, setStudentName] = useState('')
  const [studentId, setStudentId] = useState('')
  const [formData, setFormData] = useState<GamerFeatures>({
    game_genre_top1: '',
    gaming_platform_top1: '',
    esports_viewing: '',
    gaming_days_per_week: 0,
    gaming_hours_per_week: 0,
  })

  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    
    if (!studentName.trim()) {
      setError('Please enter student name')
      return
    }

    const result = GamerPredictor.predict(formData)
    setPrediction(result)
    setSubmitted(true)

    // Save to backend if authenticated
    if (isAuthenticated) {
      setSaving(true)
      try {
        await predictionsAPI.create({
          studentName: studentName.trim(),
          studentId: studentId.trim() || undefined,
          gameGenreTop1: formData.game_genre_top1,
          gamingPlatformTop1: formData.gaming_platform_top1,
          esportsViewing: formData.esports_viewing,
          gamingDaysPerWeek: formData.gaming_days_per_week,
          gamingHoursPerWeek: formData.gaming_hours_per_week || undefined,
          isRegularGamer: result.isRegularGamer,
          confidence: result.confidence,
          recommendedForEsports: result.recommendedForEsports,
          reasoning: result.reasoning,
        })
      } catch (err: any) {
        console.error('Failed to save prediction:', err)
        setError('Prediction saved locally but failed to save to server')
      } finally {
        setSaving(false)
      }
    }
  }

  const handleReset = () => {
    setStudentName('')
    setStudentId('')
    setFormData({
      game_genre_top1: '',
      gaming_platform_top1: '',
      esports_viewing: '',
      gaming_days_per_week: 0,
      gaming_hours_per_week: 0,
    })
    setPrediction(null)
    setSubmitted(false)
    setError(null)
  }

  return (
    <div className="gamer-hunt">
      <div className="gamer-hunt-container">
        <header className="gamer-hunt-header">
          <h1 className="gamer-hunt-title">🎮 Gamer Hunt</h1>
          <p className="gamer-hunt-subtitle">SNU Gaming League - E-Sports Recruitment Tool</p>
          <p className="gamer-hunt-description">
            Identify regular gamers to recruit for e-sports tournaments
          </p>
        </header>

        <div className="gamer-hunt-content">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="gamer-hunt-form">
            <div className="form-group">
              <label htmlFor="student_name">
                Student Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="student_name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter student name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="student_id">
                Student ID (Optional)
              </label>
              <input
                type="text"
                id="student_id"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="Enter student ID"
              />
            </div>

            <div className="form-group">
              <label htmlFor="game_genre_top1">
                Favorite Game Genre <span className="required">*</span>
              </label>
              <select
                id="game_genre_top1"
                value={formData.game_genre_top1}
                onChange={(e) =>
                  setFormData({ ...formData, game_genre_top1: e.target.value })
                }
                required
              >
                <option value="">Select a genre</option>
                {GamerPredictor.getGameGenres().map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="gaming_platform_top1">
                Primary Gaming Platform <span className="required">*</span>
              </label>
              <select
                id="gaming_platform_top1"
                value={formData.gaming_platform_top1}
                onChange={(e) =>
                  setFormData({ ...formData, gaming_platform_top1: e.target.value })
                }
                required
              >
                <option value="">Select a platform</option>
                {GamerPredictor.getGamingPlatforms().map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="esports_viewing">
                Do you watch Esports? <span className="required">*</span>
              </label>
              <select
                id="esports_viewing"
                value={formData.esports_viewing}
                onChange={(e) =>
                  setFormData({ ...formData, esports_viewing: e.target.value })
                }
                required
              >
                <option value="">Select an option</option>
                {GamerPredictor.getEsportsViewingOptions().map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="gaming_days_per_week">
                Gaming Days Per Week <span className="required">*</span>
              </label>
              <input
                type="number"
                id="gaming_days_per_week"
                min="0"
                max="7"
                value={formData.gaming_days_per_week || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    gaming_days_per_week: parseInt(e.target.value) || 0,
                  })
                }
                required
              />
              <small>Enter a number between 0 and 7</small>
            </div>

            <div className="form-group">
              <label htmlFor="gaming_hours_per_week">
                Gaming Hours Per Week (Optional)
              </label>
              <input
                type="number"
                id="gaming_hours_per_week"
                min="0"
                max="168"
                value={formData.gaming_hours_per_week || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    gaming_hours_per_week: parseInt(e.target.value) || 0,
                  })
                }
              />
              <small>Enter total hours per week (optional)</small>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Predict Gamer Status'}
              </button>
              {submitted && (
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  Analyze Another Student
                </button>
              )}
            </div>
          </form>

          {prediction && (
            <div className="prediction-result">
              <div
                className={`prediction-card ${
                  prediction.isRegularGamer ? 'regular-gamer' : 'not-regular-gamer'
                }`}
              >
                <div className="prediction-header">
                  <h2>
                    {prediction.isRegularGamer
                      ? '✅ Regular Gamer Detected!'
                      : '❌ Not a Regular Gamer'}
                  </h2>
                  <div className="confidence-badge">
                    Confidence: {prediction.confidence}%
                  </div>
                </div>

                {prediction.recommendedForEsports && (
                  <div className="esports-badge">
                    🏆 Recommended for E-Sports Recruitment!
                  </div>
                )}

                <div className="prediction-reasoning">
                  <h3>Analysis:</h3>
                  <ul>
                    {prediction.reasoning.map((reason, index) => (
                      <li key={index}>{reason}</li>
                    ))}
                  </ul>
                </div>

                <div className="prediction-summary">
                  <p>
                    <strong>Target:</strong> Gaming days per week &gt; 3 = Regular Gamer
                  </p>
                  <p>
                    <strong>Result:</strong>{' '}
                    {prediction.isRegularGamer
                      ? 'This student meets the criteria for regular gamer status.'
                      : 'This student does not meet the regular gamer criteria.'}
                  </p>
                  {isAuthenticated && saving === false && (
                    <p className="saved-indicator">✅ Saved to database</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <footer className="gamer-hunt-footer">
          <p>
            <strong>Impact:</strong> Builds stronger e-sports teams by identifying dedicated
            gamers
          </p>
        </footer>
      </div>
    </div>
  )
}

export default GamerHunt
