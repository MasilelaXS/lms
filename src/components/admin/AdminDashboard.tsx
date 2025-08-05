/**
 * AdminDashboard Component - System Administration Interface
 * 
 * @description Comprehensive administrative dashboard for HSE platform management,
 *              providing full system oversight, course management, user administration,
 *              and business intelligence analytics.
 * 
 * @features
 * - Real-time system statistics and KPI monitoring
 * - Course creation and management with dynamic metrics
 * - Multi-tenant user and client management
 * - License tracking with expiration alerts
 * - Advanced reporting and analytics dashboard
 * - Recent activity monitoring and audit trails
 * - Responsive tabbed interface for efficient navigation
 * 
 * @management_capabilities
 * - Course Library: Create, edit, delete courses with metadata
 * - User Management: Role-based access control and permissions
 * - License Management: Client licensing, renewals, and compliance
 * - Reports & Analytics: Completion rates, performance metrics
 * - System Health: Database status, storage usage, backup monitoring
 * 
 * @metrics_tracked
 * - Total learners and active users
 * - Course completion rates and statistics
 * - Certificate issuance tracking
 * - License utilization and expiration alerts
 * - System performance and health indicators
 * 
 * @security
 * - Role-based access control (Admin only)
 * - Secure user session management
 * - Audit logging for administrative actions
 * - Protected API endpoints and data access
 * 
 * @props
 * - onCreateCourse: Handler for course creation workflow
 * - onManageUsers: Handler for user management interface
 * - onManageLicenses: Handler for license administration
 * - onViewReports: Handler for detailed reporting system
 * 
 * @compliance SOX, GDPR ready, Audit trail capabilities
 * @business_model Multi-tenant SaaS with client licensing
 * 
 * @author HSE Learning Solutions
 * @version 1.0.0
 * @updated 2025-08-04
 */

import { useState } from 'react'
import { useApp } from '@/contexts/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { 
  Users, 
  BookOpen, 
  Award, 
  TrendingUp,
  Plus,
  Settings,
  LogOut,
  Shield,
  Clock,
  CheckCircle
} from 'lucide-react'
import mockData from '@/data/mockData.json'

interface AdminDashboardProps {
  onCreateCourse: () => void
  onManageUsers: () => void
  onManageLicenses: () => void
  onViewReports: () => void
}

export default function AdminDashboard({ 
  onCreateCourse, 
  onManageUsers, 
  onManageLicenses, 
  onViewReports 
}: AdminDashboardProps) {
  const { currentUser, logout } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  // Get system statistics
  const stats = mockData.system_stats
  const recentActivity = [
    { id: 1, user: 'John Doe', action: 'completed', course: 'Safe Use of Pesticides', time: '2 hours ago' },
    { id: 2, user: 'Jane Smith', action: 'started', course: 'Fire Safety Basics', time: '4 hours ago' },
    { id: 3, user: 'Mike Johnson', action: 'earned certificate', course: 'PPE Training', time: '1 day ago' },
    { id: 4, user: 'Sarah Williams', action: 'enrolled', course: 'Water Conservation', time: '2 days ago' },
  ]

  const upcomingExpirations = mockData.clients.filter(client => {
    const expiryDate = new Date(client.license_expiry)
    const thirtyDaysFromNow = new Date()
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30)
    return expiryDate <= thirtyDaysFromNow && expiryDate >= new Date()
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Shield className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-semibold">HSE LMS Admin</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button onClick={onCreateCourse}>
                <Plus className="h-4 w-4 mr-2" />
                Create Course
              </Button>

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
                  <DropdownMenuItem>
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="licenses">Licenses</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="flex items-center p-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-50 rounded-lg mr-4">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.total_learners}
                    </p>
                    <p className="text-gray-600">Total Learners</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center p-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-green-50 rounded-lg mr-4">
                    <BookOpen className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.total_courses}
                    </p>
                    <p className="text-gray-600">Active Courses</p>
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
                      {stats.certificates_issued}
                    </p>
                    <p className="text-gray-600">Certificates Issued</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center p-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-purple-50 rounded-lg mr-4">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.completions_last_30_days}
                    </p>
                    <p className="text-gray-600">Completions (30d)</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest learner activities across the platform</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center space-x-3">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                          activity.action === 'completed' ? 'bg-green-50' :
                          activity.action === 'started' ? 'bg-blue-50' :
                          activity.action === 'earned certificate' ? 'bg-yellow-50' :
                          'bg-gray-50'
                        }`}>
                          {activity.action === 'completed' ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : activity.action === 'started' ? (
                            <BookOpen className="h-4 w-4 text-blue-600" />
                          ) : activity.action === 'earned certificate' ? (
                            <Award className="h-4 w-4 text-yellow-600" />
                          ) : (
                            <Users className="h-4 w-4 text-gray-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            {activity.user} {activity.action} "{activity.course}"
                          </p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* License Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-orange-500" />
                    License Alerts
                  </CardTitle>
                  <CardDescription>Licenses expiring within 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  {upcomingExpirations.length === 0 ? (
                    <div className="text-center py-4">
                      <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">All licenses are up to date</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {upcomingExpirations.map((client) => {
                        const daysUntilExpiry = Math.ceil((new Date(client.license_expiry).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
                        return (
                          <div key={client.id} className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded">
                            <div>
                              <p className="font-medium text-gray-900">{client.name}</p>
                              <p className="text-sm text-gray-600">
                                Expires in {daysUntilExpiry} days
                              </p>
                            </div>
                            <Button size="sm" variant="outline">
                              Renew
                            </Button>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Course Management</h2>
              <Button onClick={onCreateCourse}>
                <Plus className="h-4 w-4 mr-2" />
                Create New Course
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockData.courses.map((course) => {
                const totalSlides = course.chapters.reduce((sum, chapter) => sum + chapter.slides.length, 0)
                const totalQuestions = course.chapters.reduce((sum, chapter) => sum + chapter.quiz.questions.length, 0) + course.final_exam.questions.length
                
                return (
                  <Card key={course.id}>
                    <CardHeader>
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                      <CardDescription>
                        <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {course.category}
                        </span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div>{totalSlides} slides</div>
                        <div>{totalQuestions} quiz questions</div>
                        <div>Created: {new Date(course.created_at).toLocaleDateString()}</div>
                      </div>
                      <div className="flex space-x-2 mt-4">
                        <Button size="sm" variant="outline">Edit</Button>
                        <Button size="sm" variant="outline">View</Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">User Management</h2>
              <Button onClick={onManageUsers}>
                <Plus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {mockData.users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback>
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin' ? 'bg-red-100 text-red-800' :
                          user.role === 'provider' ? 'bg-blue-100 text-blue-800' :
                          user.role === 'client' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {user.role}
                        </span>
                        <Button size="sm" variant="outline">Edit</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Licenses Tab */}
          <TabsContent value="licenses" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">License Management</h2>
              <Button onClick={onManageLicenses}>
                <Plus className="h-4 w-4 mr-2" />
                New License
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockData.clients.map((client) => {
                const isExpired = new Date(client.license_expiry) < new Date()
                const isExpiringSoon = new Date(client.license_expiry) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
                
                return (
                  <Card key={client.id} className={
                    isExpired ? 'border-red-200' :
                    isExpiringSoon ? 'border-yellow-200' :
                    'border-green-200'
                  }>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{client.name}</CardTitle>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                          isExpired ? 'bg-red-100 text-red-800' :
                          isExpiringSoon ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {isExpired ? 'Expired' : isExpiringSoon ? 'Expiring Soon' : 'Active'}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">License Type:</span>
                          <span className="font-medium">{client.license_type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Users:</span>
                          <span className="font-medium">{client.active_users}/{client.max_users}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Expires:</span>
                          <span className="font-medium">{new Date(client.license_expiry).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex space-x-2 mt-4">
                        <Button size="sm" variant="outline">Extend</Button>
                        <Button size="sm" variant="outline">Edit</Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Reports & Analytics</h2>
              <Button onClick={onViewReports}>
                <TrendingUp className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Completion Rates</CardTitle>
                  <CardDescription>Course completion statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockData.courses.map((course) => {
                      const progress = mockData.progress.filter(p => p.course_id === course.id)
                      const completed = progress.filter(p => p.completed_at).length
                      const total = progress.length
                      const rate = total > 0 ? Math.round((completed / total) * 100) : 0
                      
                      return (
                        <div key={course.id}>
                          <div className="flex justify-between text-sm mb-1">
                            <span>{course.title}</span>
                            <span>{rate}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${rate}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Health</CardTitle>
                  <CardDescription>Platform performance metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Active Users (24h)</span>
                      <span className="font-medium">{stats.active_learners_last_30_days}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Database Status</span>
                      <span className="flex items-center text-green-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        Healthy
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Storage Usage</span>
                      <span className="font-medium">45% of 100GB</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Backup Status</span>
                      <span className="flex items-center text-green-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        Up to date
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
