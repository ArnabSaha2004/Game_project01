const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('authToken')
}

// Helper function to set auth token
export const setAuthToken = (token: string): void => {
  localStorage.setItem('authToken', token)
}

// Helper function to remove auth token
export const removeAuthToken = (): void => {
  localStorage.removeItem('authToken')
}

// Helper function to get auth headers
const getAuthHeaders = (): HeadersInit => {
  const token = getAuthToken()
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  }
}

// API request helper
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const url = `${API_BASE_URL}${endpoint}`
  
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }))
    throw new Error(error.message || `HTTP error! status: ${response.status}`)
  }

  return response.json()
}

// Auth API
export const authAPI = {
  register: async (data: { email: string; password: string; name: string; role?: string }) => {
    return apiRequest<{ success: boolean; data: { user: any; token: string } }>('/users/register', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  login: async (email: string, password: string) => {
    return apiRequest<{ success: boolean; data: { user: any; token: string } }>('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  getCurrentUser: async () => {
    return apiRequest<{ success: boolean; data: any }>('/users/me')
  },
}

// Predictions API
export const predictionsAPI = {
  create: async (data: {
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
  }) => {
    return apiRequest<{ success: boolean; data: any }>('/predictions', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  getAll: async (params?: {
    page?: number
    limit?: number
    isRegularGamer?: boolean
    recommendedForEsports?: boolean
    search?: string
  }) => {
    const queryParams = new URLSearchParams()
    if (params?.page) queryParams.append('page', params.page.toString())
    if (params?.limit) queryParams.append('limit', params.limit.toString())
    if (params?.isRegularGamer !== undefined)
      queryParams.append('isRegularGamer', params.isRegularGamer.toString())
    if (params?.recommendedForEsports !== undefined)
      queryParams.append('recommendedForEsports', params.recommendedForEsports.toString())
    if (params?.search) queryParams.append('search', params.search)

    const query = queryParams.toString()
    return apiRequest<{
      success: boolean
      data: any[]
      pagination: { page: number; limit: number; total: number; pages: number }
    }>(`/predictions${query ? `?${query}` : ''}`)
  },

  getById: async (id: string) => {
    return apiRequest<{ success: boolean; data: any }>(`/predictions/${id}`)
  },

  update: async (id: string, data: any) => {
    return apiRequest<{ success: boolean; data: any }>(`/predictions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  },

  delete: async (id: string) => {
    return apiRequest<{ success: boolean; message: string }>(`/predictions/${id}`, {
      method: 'DELETE',
    })
  },

  getStats: async () => {
    return apiRequest<{ success: boolean; data: any }>('/predictions/stats/overview')
  },
}

// Analytics API
export const analyticsAPI = {
  getDashboard: async () => {
    return apiRequest<{ success: boolean; data: any }>('/analytics/dashboard')
  },

  getTrends: async (days?: number) => {
    const query = days ? `?days=${days}` : ''
    return apiRequest<{ success: boolean; data: any[] }>(`/analytics/trends${query}`)
  },
}

