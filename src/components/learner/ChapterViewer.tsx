import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Languages,
  ArrowLeft,
  Award
} from 'lucide-react'
import mockData from '@/data/mockData.json'

interface ChapterViewerProps {
  courseId: number
  chapterId: number
  onBack: () => void
  onChapterComplete: (chapterId: number) => void
  onStartQuiz: (chapterId: number) => void
}

export default function ChapterViewer({ 
  courseId, 
  chapterId, 
  onBack, 
  onChapterComplete,
  onStartQuiz 
}: ChapterViewerProps) {
  const { currentLanguage, setLanguage, translate } = useApp()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const course = mockData.courses.find(c => c.id === courseId)
  const chapter = course?.chapters?.find(ch => ch.id === chapterId)
  
  if (!course || !chapter) {
    return <div>Chapter not found</div>
  }

  const slides = chapter.slides || []
  const currentSlideData = slides[currentSlide]
  const progress = ((currentSlide + 1) / slides.length) * 100

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const isLastSlide = currentSlide === slides.length - 1

  const handleCompleteChapter = () => {
    onChapterComplete(chapterId)
    onStartQuiz(chapterId)
  }

  const toggleAudio = () => {
    setIsPlaying(!isPlaying)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'zu', name: 'isiZulu' },
    { code: 'xh', name: 'isiXhosa' },
    { code: 'af', name: 'Afrikaans' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-lg font-semibold">{translate(course.title)}</h1>
                <p className="text-sm text-gray-600">{translate(chapter.title)}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Language Switcher */}
              <select 
                value={currentLanguage} 
                onChange={(e) => setLanguage(e.target.value)}
                className="text-sm border rounded px-2 py-1"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
              
              <Languages className="h-4 w-4 text-gray-500" />
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="pb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>{translate('Progress')}</span>
              <span>{currentSlide + 1} / {slides.length}</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentSlideData && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl">
                {translate(currentSlideData.title)}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Image */}
              {currentSlideData.image && (
                <div className="w-full">
                  <img 
                    src={currentSlideData.image} 
                    alt={translate(currentSlideData.title)}
                    className="w-full h-64 md:h-80 object-cover rounded-lg"
                  />
                </div>
              )}
              
              {/* Content */}
              <div className="prose max-w-none">
                <p className="text-lg leading-relaxed text-gray-700">
                  {translate(currentSlideData.content)}
                </p>
              </div>
              
              {/* Audio Controls */}
              {currentSlideData.narration && (
                <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleAudio}
                    className="flex items-center space-x-2"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>{isPlaying ? translate('Pause') : translate('Play')} {translate('Audio')}</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleMute}
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>
                  
                  <span className="text-sm text-gray-600">
                    {translate('Listen to narration')}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center space-x-2"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{translate('Previous')}</span>
          </Button>

          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">
              {translate('Chapter')} {chapter.order}: {translate(chapter.title)}
            </p>
            {isLastSlide && (
              <div className="text-green-600 flex items-center justify-center space-x-1">
                <Award className="h-4 w-4" />
                <span className="text-sm">{translate('Chapter Complete')}</span>
              </div>
            )}
          </div>

          {!isLastSlide ? (
            <Button
              onClick={nextSlide}
              className="flex items-center space-x-2"
            >
              <span>{translate('Next')}</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleCompleteChapter}
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700"
            >
              <span>{translate('Take Quiz')}</span>
              <Award className="h-4 w-4" />
            </Button>
          )}
        </div>
      </main>
    </div>
  )
}
