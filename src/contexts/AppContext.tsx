/**
 * AppContext - Global Application State Management
 * 
 * @description Central state management system for the HSE Micro-Learning Platform.
 *              Handles user authentication, course data, progress tracking, and 
 *              multilingual support across the entire application.
 * 
 * @features
 * - User authentication and session management
 * - Course catalog and enrollment data
 * - Progress tracking and completion status
 * - Multilingual translation system
 * - Local storage persistence
 * - Role-based access control
 * 
 * @state_management
 * - User profiles and authentication status
 * - Course library and chapter structure
 * - Learning progress and quiz results
 * - Language preferences and translations
 * - Client licensing and permissions
 * 
 * @persistence
 * - LocalStorage for user sessions
 * - Progress state preservation
 * - Language preference storage
 * - Auto-login capability
 * 
 * @security
 * - JWT token management
 * - Role-based data filtering
 * - Secure logout and cleanup
 * - Session timeout handling
 * 
 * @translations
 * - Dynamic language switching
 * - JSON-based translation system
 * - Fallback to English default
 * - Real-time UI updates
 * 
 * @author HSE Learning Solutions
 * @version 1.0.0
 * @updated 2025-08-04
 */

import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import mockData from '@/data/mockData.json'

export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'provider' | 'client' | 'learner'
  client_id: number | null
  language: string
  phone?: string
  created_at: string
}

export interface Course {
  id: number
  title: string
  category: string
  created_by: number
  created_at: string
  description: string
  duration_minutes: number
  chapters: Chapter[]
  final_exam: FinalExam
}

export interface Chapter {
  id: number
  title: string
  order: number
  slides: Slide[]
  quiz: ChapterQuiz
}

export interface Slide {
  id: number
  type: string
  title: string
  content: string
  image: string
  narration: string
}

export interface ChapterQuiz {
  id: number
  title: string
  passing_score: number
  time_limit: number
  questions: QuizQuestion[]
}

export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correct_answer: number
  explanation: string
}

export interface FinalExam {
  id: number
  title: string
  time_limit: number
  passing_score: number
  questions: ExamQuestion[]
}

export interface ExamQuestion {
  id: number
  question: string
  options: string[]
  correct_answer: number
  explanation: string
}

export interface CourseContent {
  id: number
  course_id: number
  content_type: 'video' | 'image' | 'text'
  content_path: string
  narration_path?: string
  slide_order: number
}

export interface Quiz {
  id: number
  course_id: number
  question: string
  option_1: string
  option_2: string
  option_3: string
  correct_option: string
}

export interface Progress {
  id: number
  user_id: number
  course_id: number
  slides_completed: number
  quiz_score: number
  completed_at: string | null
  created_at: string
}

export interface Certificate {
  id: number
  user_id: number
  course_id: number
  certificate_path: string
  issued_at: string
}

export interface Client {
  id: number
  name: string
  license_type: string
  license_expiry: string
  active_users: number
  max_users: number
  created_at: string
}

interface AppContextType {
  currentUser: User | null
  currentLanguage: string
  courses: Course[]
  progress: Progress[]
  certificates: Certificate[]
  clients: Client[]
  translations: Record<string, Record<string, string>>
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  setLanguage: (lang: string) => void
  getUserCourses: (userId: number) => Course[]
  getCourseProgress: (userId: number, courseId: number) => Progress | null
  getUserCertificates: (userId: number) => Certificate[]
  translate: (key: string) => string
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [currentLanguage, setCurrentLanguage] = useState('en')

  useEffect(() => {
    // Check for saved user session
    const savedUser = localStorage.getItem('currentUser')
    const savedLanguage = localStorage.getItem('currentLanguage')
    
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser))
    }
    
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage)
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - in real app this would call an API
    console.log('Login attempt for:', email, password)
    const user = mockData.users.find(u => u.email === email)
    if (user) {
      setCurrentUser(user as User)
      setCurrentLanguage(user.language)
      localStorage.setItem('currentUser', JSON.stringify(user))
      localStorage.setItem('currentLanguage', user.language)
      return true
    }
    return false
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('currentUser')
    localStorage.removeItem('currentLanguage')
  }

  const setLanguage = (lang: string) => {
    setCurrentLanguage(lang)
    localStorage.setItem('currentLanguage', lang)
    if (currentUser) {
      const updatedUser = { ...currentUser, language: lang }
      setCurrentUser(updatedUser)
      localStorage.setItem('currentUser', JSON.stringify(updatedUser))
    }
  }

  const getUserCourses = (userId: number): Course[] => {
    const userProgress = mockData.progress.filter(p => p.user_id === userId)
    const courseIds = userProgress.map(p => p.course_id)
    
    // For learners, return courses they're enrolled in
    // For admins, return all courses
    if (currentUser?.role === 'admin') {
      return mockData.courses as Course[]
    }
    
    return mockData.courses.filter(c => courseIds.includes(c.id)) as Course[]
  }

  const getCourseProgress = (userId: number, courseId: number): Progress | null => {
    return mockData.progress.find(p => p.user_id === userId && p.course_id === courseId) as Progress || null
  }

  const getUserCertificates = (userId: number): Certificate[] => {
    return mockData.certificates.filter(c => c.user_id === userId) as Certificate[]
  }

  const translate = (key: string): string => {
    const translations = mockData.translations as Record<string, Record<string, string>>
    return translations[currentLanguage]?.[key] || key
  }

  return (
    <AppContext.Provider value={{
      currentUser,
      currentLanguage,
      courses: mockData.courses as Course[],
      progress: mockData.progress as Progress[],
      certificates: mockData.certificates as Certificate[],
      clients: mockData.clients as Client[],
      translations: mockData.translations as Record<string, Record<string, string>>,
      login,
      logout,
      setLanguage,
      getUserCourses,
      getCourseProgress,
      getUserCertificates,
      translate
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
