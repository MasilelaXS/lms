import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  ArrowLeft, 
  Download, 
  Award, 
  Calendar,
  FileText
} from 'lucide-react'
import mockData from '@/data/mockData.json'

interface CertificatesPageProps {
  onBack: () => void
}

export default function CertificatesPage({ onBack }: CertificatesPageProps) {
  const { currentUser, getUserCertificates, translate } = useApp()
  
  const certificates = getUserCertificates(currentUser?.id || 0)
  
  const getCourseTitle = (courseId: number) => {
    return mockData.courses.find(c => c.id === courseId)?.title || 'Unknown Course'
  }

  const getCourseCategory = (courseId: number) => {
    return mockData.courses.find(c => c.id === courseId)?.category || 'General'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDownloadCertificate = (certificate: { certificate_path: string; course_id: number }) => {
    // In a real app, this would download the actual PDF
    console.log('Downloading certificate:', certificate.certificate_path)
    alert(`Certificate downloaded: ${getCourseTitle(certificate.course_id)}`)
  }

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
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Award className="h-8 w-8 text-yellow-600" />
            <h1 className="text-3xl font-bold text-gray-900">
              My Certificates
            </h1>
          </div>
          <p className="text-gray-600">
            Download and share your completed course certificates
          </p>
        </div>

        {/* Certificates Grid */}
        {certificates.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Award className="h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No Certificates Yet
              </h3>
              <p className="text-gray-500 text-center max-w-md">
                Complete your courses and pass the assessments to earn certificates. 
                Your achievements will appear here.
              </p>
              <Button onClick={onBack} className="mt-6">
                Browse Courses
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((certificate) => {
              const courseTitle = getCourseTitle(certificate.course_id)
              const courseCategory = getCourseCategory(certificate.course_id)
              
              return (
                <Card key={certificate.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg leading-tight mb-2">
                          {courseTitle}
                        </CardTitle>
                        <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(courseCategory)}`}>
                          {courseCategory}
                        </div>
                      </div>
                      <Award className="h-6 w-6 text-yellow-500 flex-shrink-0" />
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Certificate Preview */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-6 border border-blue-200">
                      <div className="text-center">
                        <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                        <h4 className="font-semibold text-gray-900 text-sm">
                          Certificate of Completion
                        </h4>
                        <p className="text-xs text-gray-600 mt-1">
                          HSE Training Program
                        </p>
                      </div>
                      
                      <div className="border-t border-blue-200 mt-4 pt-4">
                        <div className="text-center">
                          <p className="text-xs font-medium text-gray-700">
                            {currentUser?.name}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {courseTitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Certificate Details */}
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>Issued: {formatDate(certificate.issued_at)}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <FileText className="h-4 w-4 mr-2" />
                        <span>Certificate ID: CERT-{certificate.id.toString().padStart(4, '0')}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2 pt-2">
                      <Button 
                        onClick={() => handleDownloadCertificate(certificate)}
                        className="flex-1"
                        size="sm"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        {translate('ui.download_certificate')}
                      </Button>
                    </div>

                    {/* Verification Info */}
                    <div className="bg-green-50 border border-green-200 rounded p-3">
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        <span className="text-xs text-green-700 font-medium">
                          Verified & Valid
                        </span>
                      </div>
                      <p className="text-xs text-green-600 mt-1">
                        This certificate is digitally verified and complies with ISO 14001/45001 standards
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Summary Stats */}
        {certificates.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-yellow-50 rounded-lg mr-4">
                  <Award className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {certificates.length}
                  </p>
                  <p className="text-gray-600">Total Certificates</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-green-50 rounded-lg mr-4">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {new Set(certificates.map(c => getCourseCategory(c.course_id))).size}
                  </p>
                  <p className="text-gray-600">Categories</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-50 rounded-lg mr-4">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatDate(certificates[certificates.length - 1]?.issued_at || new Date().toISOString()).split(',')[1]?.trim() || new Date().getFullYear()}
                  </p>
                  <p className="text-gray-600">Latest Certificate</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
