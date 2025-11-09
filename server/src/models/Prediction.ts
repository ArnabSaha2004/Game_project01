import mongoose, { Schema, Document } from 'mongoose'

export interface IPrediction extends Document {
  studentName: string
  studentId?: string
  gameGenreTop1: string
  gamingPlatformTop1: string
  esportsViewing: string
  gamingDaysPerWeek: number
  gamingHoursPerWeek?: number
  isRegularGamer: boolean
  confidence: number
  recommendedForEsports: boolean
  reasoning: string[]
  createdBy?: string
  createdAt: Date
  updatedAt: Date
}

const PredictionSchema = new Schema<IPrediction>(
  {
    studentName: {
      type: String,
      required: true,
      trim: true,
    },
    studentId: {
      type: String,
      trim: true,
    },
    gameGenreTop1: {
      type: String,
      required: true,
    },
    gamingPlatformTop1: {
      type: String,
      required: true,
    },
    esportsViewing: {
      type: String,
      required: true,
    },
    gamingDaysPerWeek: {
      type: Number,
      required: true,
      min: 0,
      max: 7,
    },
    gamingHoursPerWeek: {
      type: Number,
      min: 0,
      max: 168,
    },
    isRegularGamer: {
      type: Boolean,
      required: true,
    },
    confidence: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    recommendedForEsports: {
      type: Boolean,
      default: false,
    },
    reasoning: {
      type: [String],
      default: [],
    },
    createdBy: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

// Indexes for better query performance
PredictionSchema.index({ studentName: 1 })
PredictionSchema.index({ isRegularGamer: 1 })
PredictionSchema.index({ recommendedForEsports: 1 })
PredictionSchema.index({ createdAt: -1 })

export default mongoose.model<IPrediction>('Prediction', PredictionSchema)

