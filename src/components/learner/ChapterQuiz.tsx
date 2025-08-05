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
  Award
} from 'lucide-react'
import mockData from '@/data/mockData.json'

interface ChapterQuizProps {
  courseId: number
  chapterId: number
  onBack: () => void
  onQuizComplete: (chapterId: number, passed: boolean, score: number) => void
}

export default function ChapterQuiz({ 
  courseId, 
  chapterId, 
  onBack, 
  onQuizComplete 
}: ChapterQuizProps) {
  const { translate } = useApp()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [quizStarted, setQuizStarted] = useState(false)

  const course = mockData.courses.find(c => c.id === courseId)
  const chapter = course?.chapters?.find(ch => ch.id === chapterId)
  const quiz = chapter?.quiz
  
  const questions = useMemo(() => quiz?.questions || [], [quiz?.questions])
  const currentQuestionData = questions[currentQuestion]

  const handleSubmitQuiz = useCallback(() => {
    let correctAnswers = 0
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct_answer) {
        correctAnswers++
      }
    })
    
    const score = Math.round((correctAnswers / questions.length) * 100)
    const passed = score >= (quiz?.passing_score || 80)
    
    setShowResults(true)
    onQuizComplete(chapterId, passed, score)
  }, [questions, selectedAnswers, quiz?.passing_score, chapterId, onQuizComplete])

  useEffect(() => {
    if (quizStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (quizStarted && timeLeft === 0 && !showResults) {
      handleSubmitQuiz()
    }
  }, [timeLeft, quizStarted, showResults, handleSubmitQuiz])
  
  if (!course || !chapter || !quiz) {
    return <div>Quiz not found</div>
  }

  const startQuiz = () => {
    setQuizStarted(true)
    setTimeLeft(quiz.time_limit || 300)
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

  const isPassed = calculateScore() >= (quiz.passing_score || 80)

  // Quiz Start Screen
  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-2xl mx-4">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl mb-4">
              {translate(quiz.title)}
            </CardTitle>
            <div className="space-y-2 text-gray-600">
              <p>{translate('Chapter')}: {translate(chapter.title)}</p>
              <p>{translate('Questions')}: {questions.length}</p>
              <p>{translate('Time Limit')}: {Math.floor((quiz.time_limit || 300) / 60)} {translate('minutes')}</p>
              <p>{translate('Passing Score')}: {quiz.passing_score || 80}%</p>
            </div>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-800">
                {translate('You must pass this quiz to continue to the next chapter.')}
              </p>
            </div>
            <div className="flex justify-center space-x-4">
              <Button variant="outline" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                {translate('Back to Chapter')}
              </Button>
              <Button onClick={startQuiz} className="bg-blue-600 hover:bg-blue-700">
                {translate('Start Quiz')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Quiz Results Screen
  if (showResults) {
    const score = calculateScore()
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-2xl mx-4">
          <CardHeader className="text-center">
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
              isPassed ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {isPassed ? (
                <CheckCircle className="h-8 w-8 text-green-600" />
              ) : (
                <XCircle className="h-8 w-8 text-red-600" />
              )}
            </div>
            <CardTitle className={`text-2xl ${isPassed ? 'text-green-600' : 'text-red-600'}`}>
              {isPassed ? translate('Quiz Passed!') : translate('Quiz Failed')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{score}%</div>
              <p className="text-gray-600">
                {translate('Your Score')} ({questions.filter((_, index) => selectedAnswers[index] === questions[index].correct_answer).length} / {questions.length} {translate('correct')})
              </p>
            </div>

            {/* Answer Review */}
            <div className="space-y-4">
              <h3 className="font-semibold">{translate('Answer Review')}:</h3>
              {questions.map((question, index) => {
                const isCorrect = selectedAnswers[index] === question.correct_answer
                return (
                  <div key={index} className={`p-4 rounded-lg border ${
                    isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-start space-x-2">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium mb-2">{translate(question.question)}</p>
                        <p className="text-sm text-gray-600">
                          {translate('Correct Answer')}: {question.options[question.correct_answer]}
                        </p>
                        {question.explanation && (
                          <p className="text-sm text-gray-700 mt-1">
                            {translate(question.explanation)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex justify-center space-x-4">
              {isPassed ? (
                <Button onClick={onBack} className="bg-green-600 hover:bg-green-700">
                  <Award className="h-4 w-4 mr-2" />
                  {translate('Continue to Next Chapter')}
                </Button>
              ) : (
                <>
                  <Button variant="outline" onClick={onBack}>
                    {translate('Review Chapter')}
                  </Button>
                  <Button onClick={() => {
                    setShowResults(false)
                    setQuizStarted(false)
                    setCurrentQuestion(0)
                    setSelectedAnswers([])
                  }}>
                    {translate('Retake Quiz')}
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Quiz Questions Screen
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-lg font-semibold">{translate(quiz.title)}</h1>
              <p className="text-sm text-gray-600">
                {translate('Question')} {currentQuestion + 1} {translate('of')} {questions.length}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="h-4 w-4" />
                <span className={timeLeft < 60 ? 'text-red-600 font-semibold' : ''}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
          </div>
          
          {/* Progress */}
          <div className="pb-4">
            <Progress value={((currentQuestion + 1) / questions.length) * 100} className="w-full" />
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
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      selectedAnswers[currentQuestion] === index
                        ? 'border-blue-500 bg-blue-500'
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

          <div className="flex space-x-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-8 h-8 rounded-full text-sm ${
                  index === currentQuestion
                    ? 'bg-blue-600 text-white'
                    : selectedAnswers[index] !== -1
                    ? 'bg-green-100 text-green-600 border border-green-300'
                    : 'bg-gray-100 text-gray-400 border border-gray-300'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {currentQuestion === questions.length - 1 ? (
            <Button
              onClick={handleSubmitQuiz}
              disabled={selectedAnswers.includes(-1)}
              className="bg-green-600 hover:bg-green-700"
            >
              {translate('Submit Quiz')}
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
      </main>
    </div>
  )
}
