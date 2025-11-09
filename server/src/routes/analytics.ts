import express, { Request, Response } from 'express'
import Prediction from '../models/Prediction.js'
import { authenticate, AuthRequest } from '../middleware/auth.js'

const router = express.Router()

// Get analytics dashboard data
router.get('/dashboard', authenticate, async (req: Request, res: Response) => {
  try {
    // Overall statistics
    const total = await Prediction.countDocuments()
    const regularGamers = await Prediction.countDocuments({ isRegularGamer: true })
    const esportsRecommended = await Prediction.countDocuments({ recommendedForEsports: true })

    // Genre distribution
    const genreDistribution = await Prediction.aggregate([
      { $group: { _id: '$gameGenreTop1', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ])

    // Platform distribution
    const platformDistribution = await Prediction.aggregate([
      { $group: { _id: '$gamingPlatformTop1', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ])

    // Esports viewing habits
    const esportsDistribution = await Prediction.aggregate([
      { $group: { _id: '$esportsViewing', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ])

    // Average gaming days per week
    const avgGamingDays = await Prediction.aggregate([
      { $group: { _id: null, avgDays: { $avg: '$gamingDaysPerWeek' } } }
    ])

    // Recent predictions (last 7 days)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    const recentPredictions = await Prediction.countDocuments({
      createdAt: { $gte: sevenDaysAgo },
    })

    // Confidence distribution
    const confidenceStats = await Prediction.aggregate([
      {
        $group: {
          _id: null,
          avgConfidence: { $avg: '$confidence' },
          minConfidence: { $min: '$confidence' },
          maxConfidence: { $max: '$confidence' },
        },
      },
    ])

    res.json({
      success: true,
      data: {
        overview: {
          total,
          regularGamers,
          esportsRecommended,
          regularGamerPercentage: total > 0 ? ((regularGamers / total) * 100).toFixed(2) : 0,
          esportsPercentage: total > 0 ? ((esportsRecommended / total) * 100).toFixed(2) : 0,
          averageGamingDays: avgGamingDays[0]?.avgDays?.toFixed(2) || 0,
          recentPredictions,
        },
        genreDistribution,
        platformDistribution,
        esportsDistribution,
        confidence: confidenceStats[0] || {},
      },
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// Get trends over time
router.get('/trends', authenticate, async (req: Request, res: Response) => {
  try {
    const days = parseInt(req.query.days as string) || 30
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const trends = await Prediction.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          total: { $sum: 1 },
          regularGamers: {
            $sum: { $cond: ['$isRegularGamer', 1, 0] },
          },
          esportsRecommended: {
            $sum: { $cond: ['$recommendedForEsports', 1, 0] },
          },
        },
      },
      { $sort: { _id: 1 } },
    ])

    res.json({
      success: true,
      data: trends,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

export default router

