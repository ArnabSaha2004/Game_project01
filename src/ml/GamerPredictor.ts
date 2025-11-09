// Gamer Hunt Prediction Model
// Predicts if a student is a regular gamer (gaming_days_per_week > 3)

export interface GamerFeatures {
  game_genre_top1: string
  gaming_platform_top1: string
  esports_viewing: string
  gaming_days_per_week: number
  gaming_hours_per_week?: number
}

export interface PredictionResult {
  isRegularGamer: boolean
  confidence: number
  reasoning: string[]
  recommendedForEsports: boolean
}

// Genre weights (higher = more likely to be regular gamer)
const GENRE_WEIGHTS: Record<string, number> = {
  'Action': 0.8,
  'FPS': 0.9,
  'MOBA': 0.95,
  'Battle Royale': 0.9,
  'RPG': 0.7,
  'MMORPG': 0.85,
  'Strategy': 0.6,
  'Racing': 0.5,
  'Sports': 0.5,
  'Puzzle': 0.3,
  'Casual': 0.2,
  'Indie': 0.4,
  'Fighting': 0.75,
  'Adventure': 0.5,
}

// Platform weights
const PLATFORM_WEIGHTS: Record<string, number> = {
  'PC': 0.9,
  'PlayStation': 0.7,
  'Xbox': 0.7,
  'Nintendo Switch': 0.5,
  'Mobile': 0.3,
  'Steam': 0.85,
  'Epic Games': 0.8,
}

// Esports viewing weights
const ESPORTS_WEIGHTS: Record<string, number> = {
  'Yes': 0.9,
  'Regularly': 0.85,
  'Sometimes': 0.5,
  'Rarely': 0.2,
  'No': 0.1,
  'Never': 0.05,
}

export class GamerPredictor {
  /**
   * Predicts if a student is a regular gamer based on their gaming profile
   */
  static predict(features: GamerFeatures): PredictionResult {
    const reasoning: string[] = []
    let score = 0
    let maxScore = 0

    // Base score from gaming days per week (most important)
    const daysScore = Math.min(features.gaming_days_per_week / 7, 1) * 0.4
    score += daysScore
    maxScore += 0.4

    if (features.gaming_days_per_week >= 3) {
      reasoning.push(`Gaming ${features.gaming_days_per_week} days/week indicates regular gaming habit`)
    } else {
      reasoning.push(`Gaming ${features.gaming_days_per_week} days/week is below regular gamer threshold (3+)`)
    }

    // Genre contribution
    const genreWeight = GENRE_WEIGHTS[features.game_genre_top1] || 0.5
    const genreScore = genreWeight * 0.25
    score += genreScore
    maxScore += 0.25

    if (genreWeight >= 0.7) {
      reasoning.push(`Preferred genre "${features.game_genre_top1}" is commonly associated with regular gamers`)
    } else {
      reasoning.push(`Preferred genre "${features.game_genre_top1}" is less indicative of regular gaming`)
    }

    // Platform contribution
    const platformWeight = PLATFORM_WEIGHTS[features.gaming_platform_top1] || 0.5
    const platformScore = platformWeight * 0.2
    score += platformScore
    maxScore += 0.2

    if (platformWeight >= 0.7) {
      reasoning.push(`Platform "${features.gaming_platform_top1}" suggests dedicated gaming setup`)
    }

    // Esports viewing contribution
    const esportsWeight = ESPORTS_WEIGHTS[features.esports_viewing] || 0.3
    const esportsScore = esportsWeight * 0.15
    score += esportsScore
    maxScore += 0.15

    if (esportsWeight >= 0.7) {
      reasoning.push(`Esports viewing habit indicates strong gaming interest`)
    }

    // Calculate confidence (normalized score)
    const confidence = Math.min(score / maxScore, 1)
    
    // Determine if regular gamer (threshold: 0.6 confidence OR gaming_days_per_week >= 3)
    const isRegularGamer = features.gaming_days_per_week >= 3 || confidence >= 0.6

    // Recommended for esports if high confidence and competitive genres/platforms
    const recommendedForEsports = 
      isRegularGamer && 
      (genreWeight >= 0.7 || platformWeight >= 0.7) &&
      esportsWeight >= 0.5

    if (recommendedForEsports) {
      reasoning.push('Strong candidate for e-sports recruitment!')
    }

    return {
      isRegularGamer,
      confidence: Math.round(confidence * 100),
      reasoning,
      recommendedForEsports,
    }
  }

  /**
   * Get available options for dropdowns
   */
  static getGameGenres(): string[] {
    return Object.keys(GENRE_WEIGHTS).sort()
  }

  static getGamingPlatforms(): string[] {
    return Object.keys(PLATFORM_WEIGHTS).sort()
  }

  static getEsportsViewingOptions(): string[] {
    return ['Yes', 'Regularly', 'Sometimes', 'Rarely', 'No', 'Never']
  }
}

