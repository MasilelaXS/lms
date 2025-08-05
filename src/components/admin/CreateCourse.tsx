import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Upload,
  FileText,
  Image,
  Video,
  Volume2
} from 'lucide-react'

interface CourseSlide {
  id: string
  type: 'text' | 'image' | 'video'
  content: string
  narration?: string
  order: number
}

interface QuizQuestion {
  id: string
  question: string
  option1: string
  option2: string
  option3: string
  correctOption: '1' | '2' | '3'
}

interface CreateCourseProps {
  onBack: () => void
  onSave: (course: any) => void
}

export default function CreateCourse({ onBack, onSave }: CreateCourseProps) {
  const { currentUser } = useApp()
  const [activeTab, setActiveTab] = useState('details')
  
  // Course basic info
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  
  // Course content
  const [slides, setSlides] = useState<CourseSlide[]>([])
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([])
  
  const [isLoading, setIsLoading] = useState(false)

  const addSlide = () => {
    const newSlide: CourseSlide = {
      id: Date.now().toString(),
      type: 'text',
      content: '',
      order: slides.length + 1
    }
    setSlides([...slides, newSlide])
  }

  const updateSlide = (id: string, updates: Partial<CourseSlide>) => {
    setSlides(slides.map(slide => 
      slide.id === id ? { ...slide, ...updates } : slide
    ))
  }

  const removeSlide = (id: string) => {
    setSlides(slides.filter(slide => slide.id !== id))
  }

  const addQuizQuestion = () => {
    const newQuestion: QuizQuestion = {
      id: Date.now().toString(),
      question: '',
      option1: '',
      option2: '',
      option3: '',
      correctOption: '1'
    }
    setQuizQuestions([...quizQuestions, newQuestion])
  }

  const updateQuizQuestion = (id: string, updates: Partial<QuizQuestion>) => {
    setQuizQuestions(quizQuestions.map(q => 
      q.id === id ? { ...q, ...updates } : q
    ))
  }

  const removeQuizQuestion = (id: string) => {
    setQuizQuestions(quizQuestions.filter(q => q.id !== id))
  }

  const handleSave = async () => {
    if (!title || !category || slides.length === 0 || quizQuestions.length === 0) {
      alert('Please fill in all required fields and add at least one slide and one quiz question.')
      return
    }

    setIsLoading(true)
    
    const course = {
      title,
      category,
      description,
      slides,
      quizQuestions,
      createdBy: currentUser?.id,
      createdAt: new Date().toISOString()
    }
    
    // In a real app, this would call an API
    setTimeout(() => {
      onSave(course)
      setIsLoading(false)
    }, 1000)
  }

  const getSlideIcon = (type: string) => {
    switch (type) {
      case 'text': return <FileText className="h-4 w-4" />
      case 'image': return <Image className="h-4 w-4" />
      case 'video': return <Video className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Admin
              </Button>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={onBack}>
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={isLoading}>
                {isLoading ? 'Saving...' : 'Save Course'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create New Course</h1>
          <p className="text-gray-600 mt-2">Build engaging HSE training content for your learners</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Course Details</TabsTrigger>
            <TabsTrigger value="content">Content & Slides</TabsTrigger>
            <TabsTrigger value="quiz">Quiz Questions</TabsTrigger>
          </TabsList>

          {/* Course Details Tab */}
          <TabsContent value="details" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Set up the fundamental details of your course</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Course Title *</label>
                    <Input
                      placeholder="e.g., Safe Use of Pesticides"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Category *</label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Health">Health</SelectItem>
                        <SelectItem value="Safety">Safety</SelectItem>
                        <SelectItem value="Environment">Environment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Course Description</label>
                  <textarea
                    className="w-full min-h-[100px] px-3 py-2 border border-input rounded-md resize-none"
                    placeholder="Describe what learners will gain from this course..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content & Slides Tab */}
          <TabsContent value="content" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">Course Content</h2>
                <p className="text-gray-600">Create slides with text, images, or videos</p>
              </div>
              <Button onClick={addSlide}>
                <Plus className="h-4 w-4 mr-2" />
                Add Slide
              </Button>
            </div>

            {slides.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <FileText className="h-16 w-16 text-gray-300 mb-4" />
                  <p className="text-gray-500 text-center mb-4">
                    No slides added yet. Create your first slide to get started.
                  </p>
                  <Button onClick={addSlide}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Slide
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {slides.map((slide, index) => (
                  <Card key={slide.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg flex items-center">
                          {getSlideIcon(slide.type)}
                          <span className="ml-2">Slide {index + 1}</span>
                        </CardTitle>
                        <div className="flex items-center space-x-2">
                          <Select 
                            value={slide.type} 
                            onValueChange={(value: 'text' | 'image' | 'video') => 
                              updateSlide(slide.id, { type: value })
                            }
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="text">Text</SelectItem>
                              <SelectItem value="image">Image</SelectItem>
                              <SelectItem value="video">Video</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button 
                            variant="destructive" 
                            size="sm"
                            onClick={() => removeSlide(slide.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {slide.type === 'text' && (
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Text Content</label>
                          <textarea
                            className="w-full min-h-[100px] px-3 py-2 border border-input rounded-md resize-none"
                            placeholder="Enter your slide content..."
                            value={slide.content}
                            onChange={(e) => updateSlide(slide.id, { content: e.target.value })}
                          />
                        </div>
                      )}

                      {slide.type === 'image' && (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Image Upload</label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                              <p className="text-sm text-gray-600">
                                Drag and drop an image or click to browse
                              </p>
                              <Button variant="outline" size="sm" className="mt-2">
                                Choose File
                              </Button>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Alt Text (for accessibility)</label>
                            <Input
                              placeholder="Describe the image..."
                              value={slide.content}
                              onChange={(e) => updateSlide(slide.id, { content: e.target.value })}
                            />
                          </div>
                        </div>
                      )}

                      {slide.type === 'video' && (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Video Upload</label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                              <Video className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                              <p className="text-sm text-gray-600">
                                Upload a video file (MP4 recommended)
                              </p>
                              <Button variant="outline" size="sm" className="mt-2">
                                Choose Video
                              </Button>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Video Description</label>
                            <Input
                              placeholder="Brief description of the video content..."
                              value={slide.content}
                              onChange={(e) => updateSlide(slide.id, { content: e.target.value })}
                            />
                          </div>
                        </div>
                      )}

                      {/* Audio Narration Section */}
                      <div className="border-t pt-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <Volume2 className="h-4 w-4 text-gray-600" />
                          <label className="text-sm font-medium">Audio Narration (Optional)</label>
                        </div>
                        <div className="space-y-2">
                          <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                            <p className="text-sm text-gray-600">
                              Upload audio narration for this slide
                            </p>
                            <Button variant="outline" size="sm" className="mt-2">
                              Upload Audio
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Quiz Questions Tab */}
          <TabsContent value="quiz" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">Assessment Questions</h2>
                <p className="text-gray-600">Create quiz questions to test learner understanding</p>
              </div>
              <Button onClick={addQuizQuestion}>
                <Plus className="h-4 w-4 mr-2" />
                Add Question
              </Button>
            </div>

            {quizQuestions.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <FileText className="h-16 w-16 text-gray-300 mb-4" />
                  <p className="text-gray-500 text-center mb-4">
                    No quiz questions added yet. Create questions to assess learner knowledge.
                  </p>
                  <Button onClick={addQuizQuestion}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Question
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {quizQuestions.map((question, index) => (
                  <Card key={question.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Question {index + 1}</CardTitle>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => removeQuizQuestion(question.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Question *</label>
                        <textarea
                          className="w-full min-h-[80px] px-3 py-2 border border-input rounded-md resize-none"
                          placeholder="Enter your question..."
                          value={question.question}
                          onChange={(e) => updateQuizQuestion(question.id, { question: e.target.value })}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Option 1 *</label>
                          <div className="flex items-center space-x-2">
                            <Input
                              placeholder="First option..."
                              value={question.option1}
                              onChange={(e) => updateQuizQuestion(question.id, { option1: e.target.value })}
                            />
                            <input
                              type="radio"
                              name={`correct-${question.id}`}
                              checked={question.correctOption === '1'}
                              onChange={() => updateQuizQuestion(question.id, { correctOption: '1' })}
                            />
                            <span className="text-sm text-gray-600">Correct</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium">Option 2 *</label>
                          <div className="flex items-center space-x-2">
                            <Input
                              placeholder="Second option..."
                              value={question.option2}
                              onChange={(e) => updateQuizQuestion(question.id, { option2: e.target.value })}
                            />
                            <input
                              type="radio"
                              name={`correct-${question.id}`}
                              checked={question.correctOption === '2'}
                              onChange={() => updateQuizQuestion(question.id, { correctOption: '2' })}
                            />
                            <span className="text-sm text-gray-600">Correct</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium">Option 3 *</label>
                          <div className="flex items-center space-x-2">
                            <Input
                              placeholder="Third option..."
                              value={question.option3}
                              onChange={(e) => updateQuizQuestion(question.id, { option3: e.target.value })}
                            />
                            <input
                              type="radio"
                              name={`correct-${question.id}`}
                              checked={question.correctOption === '3'}
                              onChange={() => updateQuizQuestion(question.id, { correctOption: '3' })}
                            />
                            <span className="text-sm text-gray-600">Correct</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
