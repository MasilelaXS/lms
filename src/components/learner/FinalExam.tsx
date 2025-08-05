import { useState, useEffect, useCallback, useMemo } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  Award,
  AlertTriangle
} from 'lucide-react'
import mockData from '@/data/mockData.json'

interface FinalExamProps {
  courseId: number
  onBack: () => void
  onExamComplete: (passed: boolean, score: number) => void
}

export default function FinalExam({ 
  courseId, 
  onBack, 
  onExamComplete 
}: FinalExamProps) {
  const { translate } = useApp()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [examStarted, setExamStarted] = useState(false)

  const course = mockData.courses.find(c => c.id === courseId)
  const exam = course?.final_exam
  
  const questions = useMemo(() => exam?.questions || [], [exam?.questions])
  const currentQuestionData = questions[currentQuestion]

  const handleSubmitExam = useCallback(() => {
    let correctAnswers = 0
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct_answer) {
        correctAnswers++
      }
    })
    
    const score = Math.round((correctAnswers / questions.length) * 100)
    const passed = score >= (exam?.passing_score || 85)
    
    setShowResults(true)
    onExamComplete(passed, score)
  }, [questions, selectedAnswers, exam?.passing_score, onExamComplete])

  useEffect(() => {
    if (examStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (examStarted && timeLeft === 0 && !showResults) {
      handleSubmitExam()
    }
  }, [timeLeft, examStarted, showResults, handleSubmitExam])
  
  if (!course || !exam) {
    return <div>Final exam not found</div>
  }

  const startExam = () => {
    setExamStarted(true)
    setTimeLeft(exam.time_limit || 1800)
    setSelectedAnswers(new Array(questions.length).fill(-1))
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const calculateScore = () => {
    let correctAnswers = 0
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct_answer) {
        correctAnswers++
      }
    })
    return Math.round((correctAnswers / questions.length) * 100)
  }

  const isPassed = calculateScore() >= (exam.passing_score || 85)

  // Exam Start Screen
  if (!examStarted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-2xl mx-4">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl mb-4 text-red-600">
              {translate(exam.title)}
            </CardTitle>
            <div className="space-y-2 text-gray-600">
              <p className="text-lg font-semibold">{translate('Course')}: {translate(course.title)}</p>
              <p>{translate('Questions')}: {questions.length}</p>
              <p>{translate('Time Limit')}: {Math.floor((exam.time_limit || 1800) / 60)} {translate('minutes')}</p>
              <p>{translate('Passing Score')}: {exam.passing_score || 85}%</p>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-semibold text-red-800 mb-2">{translate('Important Instructions:')}</h3>
              <ul className="text-red-700 space-y-1 text-sm">
                <li>• {translate('This is a timed examination - you cannot pause once started')}</li>
                <li>• {translate('You must achieve')} {exam.passing_score || 85}% {translate('or higher to pass')}</li>
                <li>• {translate('Review all questions carefully before submitting')}</li>
                <li>• {translate('Once submitted, you cannot change your answers')}</li>
                <li>• {translate('Ensure stable internet connection before starting')}</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800 text-center">
                {translate('You have completed all chapter quizzes. This final examination will test your overall understanding of the course material.')}
              </p>
            </div>

            <div className="flex justify-center space-x-4">
              <Button variant="outline" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                {translate('Back to Course')}
              </Button>
              <Button onClick={startExam} className="bg-red-600 hover:bg-red-700">
                <Clock className="h-4 w-4 mr-2" />
                {translate('Start Final Exam')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Exam Results Screen
  if (showResults) {
    const score = calculateScore()
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-2xl mx-4">
          <CardHeader className="text-center">
            <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
              isPassed ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {isPassed ? (
                <Award className="h-10 w-10 text-green-600" />
              ) : (
                <XCircle className="h-10 w-10 text-red-600" />
              )}
            </div>
            <CardTitle className={`text-3xl ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
              {isPassed ? translate('Congratulations!') : translate('Exam Failed')}
            </CardTitle>
            {isPassed && (
              <p className="text-lg text-gray-600 mt-2">
                {translate('You have successfully completed the course!')}
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">{score}%</div>
              <p className="text-gray-600">
                {translate('Final Score')} ({questions.filter((_, index) => selectedAnswers[index] === questions[index].correct_answer).length} / {questions.length} {translate('correct')})
              </p>
              <p className="text-sm text-gray-500 mt-2">
                {translate('Required')}: {exam.passing_score || 85}%
              </p>
            </div>

            {isPassed ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-800 mb-2">
                  {translate('Course Completed Successfully!')}
                </h3>
                <p className="text-green-700">
                  {translate('You have earned your certificate for')} "{translate(course.title)}"
                </p>
              </div>
            ) : (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <XCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-red-800 mb-2">
                  {translate('Unfortunately, you did not pass the exam')}
                </h3>
                <p className="text-red-700">
                  {translate('Please review the course material and retake the exam when ready.')}
                </p>
              </div>
            )}

            {/* Answer Review */}
            <div className="space-y-4">
              <h3 className="font-semibold">{translate('Answer Review')}:</h3>
              <div className="max-h-64 overflow-y-auto space-y-3">
                {questions.map((question, index) => {
                  const isCorrect = selectedAnswers[index] === question.correct_answer
                  return (
                    <div key={index} className={`p-3 rounded-lg border text-sm ${
                      isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                    }`}>
                      <div className="flex items-start space-x-2">
                        {isCorrect ? (
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium mb-1">{index + 1}. {translate(question.question)}</p>
                          <p className="text-gray-600">
                            {translate('Correct')}: {question.options[question.correct_answer]}
                          </p>
                          {question.explanation && (
                            <p className="text-gray-700 mt-1">
                              {translate(question.explanation)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              {isPassed ? (
                <Button onClick={onBack} className="bg-green-600 hover:bg-green-700">
                  <Award className="h-4 w-4 mr-2" />
                  {translate('View Certificate')}
                </Button>
              ) : (
                <>
                  <Button variant="outline" onClick={onBack}>
                    {translate('Review Course')}
                  </Button>
                  <Button onClick={() => {
                    setShowResults(false)
                    setExamStarted(false)
                    setCurrentQuestion(0)
                    setSelectedAnswers([])
                  }}>
                    {translate('Retake Exam')}
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Exam Questions Screen
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-red-600 text-white sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-lg font-semibold">{translate('Final Examination')}</h1>
              <p className="text-red-100 text-sm">
                {translate('Question')} {currentQuestion + 1} {translate('of')} {questions.length}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="h-4 w-4" />
                <span className={`${timeLeft < 300 ? 'text-yellow-300 font-semibold animate-pulse' : ''}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
          </div>
          
          {/* Progress */}
          <div className="pb-4">
            <Progress 
              value={((currentQuestion + 1) / questions.length) * 100} 
              className="w-full bg-red-700"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentQuestionData && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {translate(currentQuestionData.question)}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {currentQuestionData.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                    selectedAnswers[currentQuestion] === index
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      selectedAnswers[currentQuestion] === index
                        ? 'border-red-500 bg-red-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedAnswers[currentQuestion] === index && (
                        <div className="w-full h-full rounded-full bg-white transform scale-50"></div>
                      )}
                    </div>
                    <span>{translate(option)}</span>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <Button
            variant="outline"
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
          >
            {translate('Previous')}
          </Button>

          <div className="text-center">
            <div className="flex justify-center space-x-1 mb-2">
              {questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-6 h-6 rounded text-xs ${
                    index === currentQuestion
                      ? 'bg-red-600 text-white'
                      : selectedAnswers[index] !== -1
                      ? 'bg-green-100 text-green-600 border border-green-300'
                      : 'bg-gray-100 text-gray-400 border border-gray-300'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500">
              {selectedAnswers.filter(a => a !== -1).length} / {questions.length} {translate('answered')}
            </p>
          </div>

          {currentQuestion === questions.length - 1 ? (
            <Button
              onClick={handleSubmitExam}
              disabled={selectedAnswers.includes(-1)}
              className="bg-red-600 hover:bg-red-700"
            >
              {translate('Submit Final Exam')}
            </Button>
          ) : (
            <Button
              onClick={nextQuestion}
              disabled={selectedAnswers[currentQuestion] === -1}
            >
              {translate('Next')}
            </Button>
          )}
        </div>

        {/* Warning for unanswered questions */}
        {selectedAnswers.includes(-1) && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <p className="text-sm text-yellow-800">
                {translate('Please answer all questions before submitting the exam.')}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
