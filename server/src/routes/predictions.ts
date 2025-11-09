import express, { Request, Response } from 'express'
import Prediction from '../models/Prediction.js'
import { authenticate, AuthRequest } from '../middleware/auth.js'
import { body, validationResult } from 'express-validator'

const router = express.Router()

// Validation rules
const predictionValidation = [
  body('studentName').trim().notEmpty().withMessage('Student name is required'),
  body('gameGenreTop1').notEmpty().withMessage('Game genre is required'),
  body('gamingPlatformTop1').notEmpty().withMessage('Gaming platform is required'),
  body('esportsViewing').notEmpty().withMessage('Esports viewing is required'),
  body('gamingDaysPerWeek').isInt({ min: 0, max: 7 }).withMessage('Gaming days must be between 0 and 7'),
  body('gamingHoursPerWeek').optional().isInt({ min: 0, max: 168 }),
]

// Create a new prediction
router.post('/', predictionValidation, async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const prediction = new Prediction(req.body)
    await prediction.save()

    res.status(201).json({
      success: true,
      data: prediction,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// Get all predictions (with pagination)
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 20
    const skip = (page - 1) * limit

    const filter: any = {}
    
    // Filter by regular gamer status
    if (req.query.isRegularGamer !== undefined) {
      filter.isRegularGamer = req.query.isRegularGamer === 'true'
    }

    // Filter by esports recommendation
    if (req.query.recommendedForEsports !== undefined) {
      filter.recommendedForEsports = req.query.recommendedForEsports === 'true'
    }

    // Search by student name
    if (req.query.search) {
      filter.studentName = { $regex: req.query.search, $options: 'i' }
    }

    const predictions = await Prediction.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()

    const total = await Prediction.countDocuments(filter)

    res.json({
      success: true,
      data: predictions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// Get a single prediction by ID
router.get('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const prediction = await Prediction.findById(req.params.id)

    if (!prediction) {
      return res.status(404).json({
        success: false,
        message: 'Prediction not found',
      })
    }

    res.json({
      success: true,
      data: prediction,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// Update a prediction
router.put('/:id', authenticate, predictionValidation, async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    const prediction = await Prediction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!prediction) {
      return res.status(404).json({
        success: false,
        message: 'Prediction not found',
      })
    }

    res.json({
      success: true,
      data: prediction,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// Delete a prediction
router.delete('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const prediction = await Prediction.findByIdAndDelete(req.params.id)

    if (!prediction) {
      return res.status(404).json({
        success: false,
        message: 'Prediction not found',
      })
    }

    res.json({
      success: true,
      message: 'Prediction deleted successfully',
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

// Get statistics
router.get('/stats/overview', authenticate, async (req: Request, res: Response) => {
  try {
    const total = await Prediction.countDocuments()
    const regularGamers = await Prediction.countDocuments({ isRegularGamer: true })
    const esportsRecommended = await Prediction.countDocuments({ recommendedForEsports: true })
    
    const avgConfidence = await Prediction.aggregate([
      { $group: { _id: null, avgConfidence: { $avg: '$confidence' } } }
    ])

    res.json({
      success: true,
      data: {
        total,
        regularGamers,
        esportsRecommended,
        averageConfidence: avgConfidence[0]?.avgConfidence || 0,
      },
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

export default router

