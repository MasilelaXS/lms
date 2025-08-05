/**
 * CourseNavigator Component - Progressive Learning System
 * 
 * @description Advanced course navigation system with progressive unlocking,
 *              mandatory assessments, and comprehensive learning flow management.
 *              Implements educational best practices for adult learning.
 * 
 * @features
 * - Chapter-based learning progression
 * - Mandatory quiz completion (80% passing score)
 * - Progressive chapter unlocking system
 * - Timed final examinations (30 minutes)
 * - Automatic certificate generation upon completion
 * - Real-time progress tracking and state management
 * - Multilingual content delivery
 * - Mobile-optimized learning interface
 * 
 * @learning_flow
 * 1. Course Overview → Chapter Selection
 * 2. Chapter Content → Slides with Images/Audio
 * 3. Chapter Quiz → Must pass to unlock next chapter
 * 4. Repeat for all chapters
 * 5. Final Exam → Comprehensive assessment
 * 6. Certificate → Automatic generation and download
 * 
 * @assessment_standards
 * - Chapter Quiz: 80% minimum passing score
 * - Final Exam: 85% minimum passing score
 * - Time limits enforced for examinations
 * - Detailed feedback and explanations provided
 * 
 * @props
 * - courseId: Course identifier for content loading
 * - onBack: Function to return to dashboard
 * 
 * @compliance ISO 14001, ISO 45001, Adult Learning Principles
 * @methodology Micro-learning, Progressive Disclosure, Competency-Based
 * 
 * @author HSE Learning Solutions
 * @version 1.0.0
 * @updated 2025-08-04
 */

import { useState, useEffect, useMemo } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  ArrowLeft,
  BookOpen,
  CheckCircle,
  Clock,
  Award,
  Play,
  Lock,
  AlertTriangle
} from 'lucide-react'
import mockData from '@/data/mockData.json'
import ChapterViewer from './ChapterViewer'
import ChapterQuiz from './ChapterQuiz'
import FinalExam from './FinalExam'
import Congratulations from './Congratulations'

interface CourseNavigatorProps {
  courseId: number
  onBack: () => void
  onComplete: () => void
}

interface ChapterProgress {
  chapterId: number
  completed: boolean
  quizPassed: boolean
  score?: number
}

export default function CourseNavigator({ courseId, onBack, onComplete }: CourseNavigatorProps) {
  const { currentUser, translate } = useApp()
  const [currentView, setCurrentView] = useState<'overview' | 'chapter' | 'quiz' | 'exam' | 'congratulations'>('overview')
  const [currentChapterId, setCurrentChapterId] = useState<number | null>(null)
  const [chapterProgress, setChapterProgress] = useState<ChapterProgress[]>([])
  const [finalExamScore, setFinalExamScore] = useState(0)

  const course = mockData.courses.find(c => c.id === courseId)
  const chapters = useMemo(() => course?.chapters || [], [course?.chapters])
  const finalExam = course?.final_exam

  useEffect(() => {
    // Initialize chapter progress
    const initialProgress = chapters.map(chapter => ({
      chapterId: chapter.id,
      completed: false,
      quizPassed: false,
      score: 0
    }))
    setChapterProgress(initialProgress)
  }, [chapters])
  
  if (!course || !currentUser) {
    return <div>Course not found</div>
  }

  const handleStartChapter = (chapterId: number) => {
    setCurrentChapterId(chapterId)
    setCurrentView('chapter')
  }

  const handleChapterComplete = () => {
    // Chapter completion is handled when quiz is started
  }

  const handleStartQuiz = (chapterId: number) => {
    setCurrentChapterId(chapterId)
    setCurrentView('quiz')
  }

  const handleQuizComplete = (chapterId: number, passed: boolean, score: number) => {
    setChapterProgress(prev => prev.map(p => 
      p.chapterId === chapterId 
        ? { ...p, completed: true, quizPassed: passed, score }
        : p
    ))
    setCurrentView('overview')
  }

  const handleStartFinalExam = () => {
    setCurrentView('exam')
  }

  const handleFinalExamComplete = (passed: boolean, score: number) => {
    setFinalExamScore(score)
    if (passed) {
      setCurrentView('congratulations')
    } else {
      setCurrentView('overview')
    }
  }

  const handleDownloadCertificate = () => {
    // In a real app, this would generate and download a PDF certificate
    const certificateData = {
      studentName: currentUser.name,
      courseName: course.title,
      completionDate: new Date().toLocaleDateString(),
      score: finalExamScore,
      certificateId: `HSE-${course.id}-${currentUser.id}-${Date.now()}`
    }
    
    console.log('Generating certificate:', certificateData)
    alert(`Certificate generated for ${currentUser.name}!\n\nCourse: ${course.title}\nScore: ${finalExamScore}%\nDate: ${new Date().toLocaleDateString()}`)
  }

  const canStartChapter = (chapterOrder: number) => {
    if (chapterOrder === 1) return true
    
    const previousChapter = chapterProgress.find(p => {
      const chapter = chapters.find(c => c.id === p.chapterId)
      return chapter && chapter.order === chapterOrder - 1
    })
    
    return previousChapter?.quizPassed || false
  }

  const canStartFinalExam = () => {
    return chapterProgress.every(p => p.quizPassed)
  }

  const overallProgress = () => {
    const completedChapters = chapterProgress.filter(p => p.quizPassed).length
    const totalChapters = chapters.length
    return totalChapters > 0 ? (completedChapters / totalChapters) * 100 : 0
  }

  // Dynamic component rendering
  const renderCurrentView = () => {
    switch (currentView) {
      case 'chapter': {
        return (
          <ChapterViewer
            courseId={courseId}
            chapterId={currentChapterId!}
            onBack={() => setCurrentView('overview')}
            onChapterComplete={handleChapterComplete}
            onStartQuiz={handleStartQuiz}
          />
        )
      }
      
      case 'quiz': {
        return (
          <ChapterQuiz
            courseId={courseId}
            chapterId={currentChapterId!}
            onBack={() => setCurrentView('overview')}
            onQuizComplete={handleQuizComplete}
          />
        )
      }
      
      case 'exam': {
        return (
          <FinalExam
            courseId={courseId}
            onBack={() => setCurrentView('overview')}
            onExamComplete={handleFinalExamComplete}
          />
        )
      }
      
      case 'congratulations': {
        return (
          <Congratulations
            courseId={courseId}
            finalScore={finalExamScore}
            onBack={onComplete}
            onDownloadCertificate={handleDownloadCertificate}
          />
        )
      }
      
      default:
        return null
    }
  }

  if (currentView !== 'overview') {
    return renderCurrentView()
  }

  // Course Overview
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-xl font-semibold">{translate(course.title)}</h1>
                <p className="text-sm text-gray-600">{translate(course.category)}</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-gray-600">{translate('Progress')}</p>
              <p className="text-lg font-semibold">{Math.round(overallProgress())}%</p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="pb-4">
            <Progress value={overallProgress()} className="w-full" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Course Description */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-6 w-6" />
              <span>{translate('Course Overview')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">{translate(course.description)}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span>{course.duration_minutes} {translate('minutes')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4 text-gray-500" />
                <span>{chapters.length} {translate('chapters')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4 text-gray-500" />
                <span>{translate('Certificate included')}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chapters */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">{translate('Course Chapters')}</h2>
          
          {chapters.map((chapter) => {
            const progress = chapterProgress.find(p => p.chapterId === chapter.id)
            const canStart = canStartChapter(chapter.order)
            const isCompleted = progress?.quizPassed || false
            
            return (
              <Card key={chapter.id} className={`${
                isCompleted ? 'border-green-200 bg-green-50' : 
                canStart ? 'border-blue-200' : 'border-gray-200 bg-gray-50'
              }`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                        isCompleted ? 'bg-green-100' :
                        canStart ? 'bg-blue-100' : 'bg-gray-100'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="h-6 w-6 text-green-600" />
                        ) : canStart ? (
                          <Play className="h-6 w-6 text-blue-600" />
                        ) : (
                          <Lock className="h-6 w-6 text-gray-400" />
                        )}
                      </div>
                      
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="text-lg font-semibold">
                            {translate('Chapter')} {chapter.order}: {translate(chapter.title)}
                          </h3>
                          {isCompleted && progress?.score && (
                            <span className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded">
                              {progress.score}%
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600">
                          {chapter.slides?.length || 0} {translate('slides')} • 
                          {chapter.quiz?.questions?.length || 0} {translate('quiz questions')}
                        </p>
                        {!canStart && (
                          <p className="text-sm text-gray-500 flex items-center space-x-1 mt-1">
                            <Lock className="h-3 w-3" />
                            <span>{translate('Complete previous chapter to unlock')}</span>
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      {isCompleted ? (
                        <Button
                          variant="outline"
                          onClick={() => handleStartChapter(chapter.id)}
                          className="text-green-600 border-green-600 hover:bg-green-50"
                        >
                          {translate('Review')}
                        </Button>
                      ) : canStart ? (
                        <Button
                          onClick={() => handleStartChapter(chapter.id)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          {translate('Start')}
                        </Button>
                      ) : (
                        <Button disabled variant="outline">
                          {translate('Locked')}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Final Exam */}
        {finalExam && (
          <Card className={`mt-8 ${
            canStartFinalExam() ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-gray-50'
          }`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                    canStartFinalExam() ? 'bg-red-100' : 'bg-gray-100'
                  }`}>
                    {canStartFinalExam() ? (
                      <Award className="h-6 w-6 text-red-600" />
                    ) : (
                      <Lock className="h-6 w-6 text-gray-400" />
                    )}
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-red-600">
                      {translate('Final Examination')}
                    </h3>
                    <p className="text-gray-600">
                      {finalExam.questions?.length || 0} {translate('questions')} • 
                      {Math.floor((finalExam.time_limit || 1800) / 60)} {translate('minutes')} • 
                      {translate('Passing')}: {finalExam.passing_score || 85}%
                    </p>
                    {!canStartFinalExam() && (
                      <p className="text-sm text-gray-500 flex items-center space-x-1 mt-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{translate('Complete all chapters to unlock final exam')}</span>
                      </p>
                    )}
                  </div>
                </div>
                
                <div>
                  {canStartFinalExam() ? (
                    <Button
                      onClick={handleStartFinalExam}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <Award className="h-4 w-4 mr-2" />
                      {translate('Start Final Exam')}
                    </Button>
                  ) : (
                    <Button disabled variant="outline">
                      {translate('Locked')}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
