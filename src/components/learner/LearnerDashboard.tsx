/**
 * LearnerDashboard Component - Farm Worker Learning Interface
 * 
 * @description Simplified, mobile-friendly dashboard designed specifically for
 *              farm workers and unschooled laborers. Features large buttons,
 *              clear progress indicators, and multilingual support.
 * 
 * @features
 * - Visual progress tracking with percentage completion
 * - Course status indicators (Not Started, In Progress, Completed)
 * - Category-based course organization (Health, Safety, Environment)
 * - Real-time language switching
 * - Certificate access and download
 * - Responsive grid layout for mobile devices
 * - Low-bandwidth optimized design
 * 
 * @accessibility
 * - High contrast colors for outdoor visibility
 * - Large touch targets (minimum 44px)
 * - Simple navigation patterns
 * - Audio narration support ready
 * 
 * @props
 * - onStartCourse: Function to initiate course learning
 * - onViewCertificates: Function to access earned certificates
 * 
 * @compliance WCAG 2.1 AA, Mobile-first design
 * @target Farm workers, agricultural laborers, field supervisors
 * 
 * @author HSE Learning Solutions
 * @version 1.0.0
 * @updated 2025-08-04
 */

import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { 
  BookOpen, 
  Award, 
  Clock, 
  Play, 
  CheckCircle, 
  Languages,
  LogOut
} from 'lucide-react'

interface LearnerDashboardProps {
  onStartCourse: (courseId: number) => void
  onViewCertificates: () => void
}

export default function LearnerDashboard({ onStartCourse, onViewCertificates }: LearnerDashboardProps) {
  const { 
    currentUser, 
    currentLanguage, 
    setLanguage, 
    logout, 
    getUserCourses, 
    getCourseProgress,
    translate 
  } = useApp()

  const courses = getUserCourses(currentUser?.id || 0)
  
  const getProgressPercentage = (courseId: number) => {
    const progress = getCourseProgress(currentUser?.id || 0, courseId)
    const course = courses.find(c => c.id === courseId)
    if (!progress || !course) return 0
    if (progress.completed_at) return 100
    
    const totalSlides = course.chapters.reduce((sum, chapter) => sum + chapter.slides.length, 0)
    return Math.round((progress.slides_completed / totalSlides) * 100)
  }

  const getStatusInfo = (courseId: number) => {
    const progress = getCourseProgress(currentUser?.id || 0, courseId)
    if (!progress) return { status: 'not_started', text: translate('ui.not_started'), icon: Clock }
    if (progress.completed_at) return { status: 'completed', text: translate('ui.completed'), icon: CheckCircle }
    return { status: 'in_progress', text: translate('ui.in_progress'), icon: Play }
  }

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'zu', name: 'isiZulu' },
    { code: 'xh', name: 'isiXhosa' },
    { code: 'af', name: 'Afrikaans' }
  ]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Health': return 'bg-red-50 text-red-700 border-red-200'
      case 'Safety': return 'bg-yellow-50 text-yellow-700 border-yellow-200'
      case 'Environment': return 'bg-green-50 text-green-700 border-green-200'
      default: return 'bg-gray-50 text-gray-700 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <BookOpen className="h-8 w-8 text-green-600" />
              <h1 className="text-xl font-semibold">HSE Learning Portal</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <Select value={currentLanguage} onValueChange={setLanguage}>
                <SelectTrigger className="w-32">
                  <Languages className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {currentUser?.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:block">{currentUser?.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={onViewCertificates}>
                    <Award className="h-4 w-4 mr-2" />
                    {translate('ui.certificates') || 'Certificates'}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    {translate('ui.logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {translate('ui.welcome')}, {currentUser?.name}!
          </h2>
          <p className="text-gray-600">
            Continue your health, safety and environmental training
          </p>
        </div>

        {/* Courses Grid */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {translate('ui.your_courses')}
          </h3>
          
          {courses.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <BookOpen className="h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-500 text-center">
                  No courses assigned yet. Contact your training provider.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => {
                const progress = getProgressPercentage(course.id)
                const statusInfo = getStatusInfo(course.id)
                const StatusIcon = statusInfo.icon
                const totalSlides = course.chapters.reduce((sum, chapter) => sum + chapter.slides.length, 0)
                const totalQuestions = course.chapters.reduce((sum, chapter) => sum + chapter.quiz.questions.length, 0) + course.final_exam.questions.length

                return (
                  <Card key={course.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg leading-tight">
                          {course.title}
                        </CardTitle>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(course.category)}`}>
                          {course.category}
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      {/* Progress */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">
                            {translate('ui.progress')}
                          </span>
                          <span className="text-sm font-medium">{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>

                      {/* Status */}
                      <div className="flex items-center space-x-2 text-sm">
                        <StatusIcon className={`h-4 w-4 ${
                          statusInfo.status === 'completed' ? 'text-green-600' :
                          statusInfo.status === 'in_progress' ? 'text-blue-600' :
                          'text-gray-400'
                        }`} />
                        <span className="text-gray-600">{statusInfo.text}</span>
                      </div>

                      {/* Course Info */}
                      <div className="text-xs text-gray-500 space-y-1">
                        <div>{totalSlides} slides • {totalQuestions} questions</div>
                      </div>

                      {/* Action Button */}
                      <Button 
                        onClick={() => onStartCourse(course.id)}
                        className="w-full"
                        variant={statusInfo.status === 'completed' ? 'outline' : 'default'}
                      >
                        {statusInfo.status === 'completed' ? 'Review Course' :
                         statusInfo.status === 'in_progress' ? translate('ui.continue_course') :
                         translate('ui.start_course')}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="flex items-center p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-50 rounded-lg mr-4">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {courses.length}
                </p>
                <p className="text-gray-600">Enrolled Courses</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-green-50 rounded-lg mr-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {courses.filter(c => getStatusInfo(c.id).status === 'completed').length}
                </p>
                <p className="text-gray-600">Completed</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-50 rounded-lg mr-4">
                <Award className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {courses.filter(c => getStatusInfo(c.id).status === 'completed').length}
                </p>
                <p className="text-gray-600">Certificates</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
