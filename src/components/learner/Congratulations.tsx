import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Award,
  Download,
  Star,
  Calendar,
  User,
  BookOpen,
  ArrowLeft,
  Share2
} from 'lucide-react'
import mockData from '@/data/mockData.json'

interface CongratulationsProps {
  courseId: number
  finalScore: number
  onBack: () => void
  onDownloadCertificate: () => void
}

export default function Congratulations({ 
  courseId, 
  finalScore, 
  onBack, 
  onDownloadCertificate 
}: CongratulationsProps) {
  const { currentUser, translate } = useApp()
  
  const course = mockData.courses.find(c => c.id === courseId)
  
  if (!course || !currentUser) {
    return <div>Course or user not found</div>
  }

  const completionDate = new Date().toLocaleDateString()
  const certificateId = `HSE-${course.id}-${currentUser.id}-${Date.now()}`

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `I completed ${course.title}!`,
        text: `I just earned my certificate in ${course.title} with a score of ${finalScore}%!`,
        url: window.location.href
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-8">
        {/* Congratulations Header */}
        <div className="text-center space-y-4">
          <div className="mx-auto w-24 h-24 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center animate-bounce">
            <Award className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            {translate('Congratulations!')}
          </h1>
          <p className="text-xl text-gray-600">
            {translate('You have successfully completed the course')}
          </p>
        </div>

        {/* Certificate Card */}
        <Card className="overflow-hidden border-2 border-gradient-to-r from-green-400 to-blue-500 shadow-2xl">
          <div className="bg-gradient-to-r from-green-400 to-blue-500 p-1">
            <div className="bg-white rounded-t-lg">
              <CardHeader className="text-center bg-gradient-to-r from-green-50 to-blue-50 pb-8">
                <div className="flex justify-center space-x-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-8 w-8 text-yellow-400 fill-current" />
                  ))}
                </div>
                <CardTitle className="text-3xl font-bold text-gray-800 mb-2">
                  {translate('Certificate of Completion')}
                </CardTitle>
                <p className="text-lg text-gray-600">
                  {translate('Health, Safety & Environmental Training')}
                </p>
              </CardHeader>
              
              <CardContent className="p-8 space-y-6">
                {/* Certificate Content */}
                <div className="text-center space-y-4">
                  <p className="text-lg text-gray-700">
                    {translate('This is to certify that')}
                  </p>
                  
                  <div className="border-b-2 border-gray-300 pb-2 mb-4">
                    <h2 className="text-3xl font-bold text-gray-800">
                      {currentUser.name}
                    </h2>
                  </div>
                  
                  <p className="text-lg text-gray-700">
                    {translate('has successfully completed the course')}
                  </p>
                  
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg">
                    <h3 className="text-2xl font-bold text-gray-800">
                      {translate(course.title)}
                    </h3>
                    <p className="text-gray-600 mt-2">
                      {translate('Category')}: {translate(course.category)}
                    </p>
                  </div>
                  
                  <p className="text-lg text-gray-700">
                    {translate('with a final score of')}
                  </p>
                  
                  <div className="text-4xl font-bold text-green-600">
                    {finalScore}%
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-gray-200">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Calendar className="h-5 w-5 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-500">{translate('Date Completed')}</span>
                    </div>
                    <p className="font-semibold">{completionDate}</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <User className="h-5 w-5 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-500">{translate('Certificate ID')}</span>
                    </div>
                    <p className="font-semibold text-sm">{certificateId}</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <BookOpen className="h-5 w-5 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-500">{translate('Duration')}</span>
                    </div>
                    <p className="font-semibold">{course.duration_minutes} {translate('minutes')}</p>
                  </div>
                </div>

                {/* Signature Area */}
                <div className="pt-8 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="border-b border-gray-300 mb-2 pb-1">
                        <p className="text-lg font-semibold">HSE Training Authority</p>
                      </div>
                      <p className="text-sm text-gray-500">{translate('Authorized Signature')}</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="border-b border-gray-300 mb-2 pb-1">
                        <p className="text-lg font-semibold">{completionDate}</p>
                      </div>
                      <p className="text-sm text-gray-500">{translate('Date Issued')}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </div>
          </div>
        </Card>

        {/* Achievement Summary */}
        <Card className="bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-6 w-6 text-green-600" />
              <span>{translate('Course Achievement Summary')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <h3 className="text-2xl font-bold text-green-600">
                  {course.chapters?.length || 0}
                </h3>
                <p className="text-sm text-gray-600">{translate('Chapters Completed')}</p>
              </div>
              
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-600">
                  {course.chapters?.reduce((total, chapter) => total + (chapter.quiz?.questions?.length || 0), 0) || 0}
                </h3>
                <p className="text-sm text-gray-600">{translate('Quiz Questions Answered')}</p>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <h3 className="text-2xl font-bold text-purple-600">
                  {finalScore}%
                </h3>
                <p className="text-sm text-gray-600">{translate('Final Exam Score')}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Button 
            onClick={onDownloadCertificate}
            className="bg-green-600 hover:bg-green-700 text-white"
            size="lg"
          >
            <Download className="h-5 w-5 mr-2" />
            {translate('Download Certificate')}
          </Button>
          
          <Button 
            onClick={handleShare}
            variant="outline"
            size="lg"
          >
            <Share2 className="h-5 w-5 mr-2" />
            {translate('Share Achievement')}
          </Button>
          
          <Button 
            onClick={onBack}
            variant="outline"
            size="lg"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            {translate('Back to Dashboard')}
          </Button>
        </div>

        {/* Motivational Message */}
        <Card className="bg-gradient-to-r from-green-500 to-blue-600 text-white">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-bold mb-2">
              {translate('Excellent Work!')}
            </h3>
            <p className="text-green-100">
              {translate('You have demonstrated excellent understanding of health, safety, and environmental practices. Use this knowledge to make your workplace safer for everyone.')}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
