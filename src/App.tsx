/**
 * HSE Micro-Learning Platform - Main Application Component
 * 
 * @description Main application component that handles routing, authentication,
 *              and global state management for the HSE training platform.
 * 
 * @features
 * - User authentication and role-based routing
 * - Multi-tenant course access control
 * - Progressive learning system with chapter-based navigation
 * - Multilingual support with dynamic language switching
 * - Responsive design optimized for mobile farm workers
 * 
 * @compliance ISO 14001, ISO 45001 ready
 * @languages English, Zulu, Xhosa, Afrikaans
 * @target Farm workers, agricultural professionals, HSE training providers
 * 
 * @author HSE Learning Solutions
 * @version 1.0.0
 * @created 2025-08-04
 */

import { useState } from 'react'
import { AppProvider, useApp } from '@/contexts/AppContext'
import LoginPage from '@/components/auth/LoginPage'
import LearnerDashboard from '@/components/learner/LearnerDashboard'
import CourseNavigator from '@/components/learner/CourseNavigator'
import CertificatesPage from '@/components/learner/CertificatesPage'
import AdminDashboard from '@/components/admin/AdminDashboard'
import CreateCourse from '@/components/admin/CreateCourse'

interface CourseData {
  title: string
  category: string
  description: string
  slides: Array<{
    id: string
    type: string
    content: string
    order: number
  }>
  quizQuestions: Array<{
    id: string
    question: string
    option1: string
    option2: string
    option3: string
    correctOption: string
  }>
  createdBy?: number
  createdAt: string
}

function AppContent() {
  const { currentUser } = useApp()
  const [currentView, setCurrentView] = useState<{
    type: 'dashboard' | 'course' | 'certificates' | 'admin' | 'createCourse'
    courseId?: number
  }>({ type: 'dashboard' })

  if (!currentUser) {
    return <LoginPage />
  }

  const handleStartCourse = (courseId: number) => {
    setCurrentView({ type: 'course', courseId })
  }

  const handleBackToDashboard = () => {
    if (currentUser.role === 'admin') {
      setCurrentView({ type: 'admin' })
    } else {
      setCurrentView({ type: 'dashboard' })
    }
  }

  const handleViewCertificates = () => {
    setCurrentView({ type: 'certificates' })
  }

  const handleCreateCourse = () => {
    setCurrentView({ type: 'createCourse' })
  }

  const handleCourseCreated = (course: CourseData) => {
    console.log('Course created:', course)
    setCurrentView({ type: 'admin' })
  }

  // Admin views
  if (currentUser.role === 'admin') {
    switch (currentView.type) {
      case 'createCourse':
        return (
          <CreateCourse
            onBack={() => setCurrentView({ type: 'admin' })}
            onSave={handleCourseCreated}
          />
        )
      default:
        return (
          <AdminDashboard
            onCreateCourse={handleCreateCourse}
            onManageUsers={() => console.log('Manage users')}
            onManageLicenses={() => console.log('Manage licenses')}
            onViewReports={() => console.log('View reports')}
          />
        )
    }
  }

  // Learner views
  switch (currentView.type) {
    case 'course':
      return (
        <CourseNavigator
          courseId={currentView.courseId!}
          onBack={handleBackToDashboard}
          onComplete={handleBackToDashboard}
        />
      )
    
    case 'certificates':
      return (
        <CertificatesPage
          onBack={handleBackToDashboard}
        />
      )
    
    default:
      return (
        <LearnerDashboard
          onStartCourse={handleStartCourse}
          onViewCertificates={handleViewCertificates}
        />
      )
  }
}

function App() {
  return (
    <AppProvider>
      <div className="App">
        <AppContent />
      </div>
    </AppProvider>
  )
}

export default App
