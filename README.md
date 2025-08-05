# HSE Micro-Learning Platform

A comprehensive Learning Management System (LMS) built for Health, Safety & Environmental training, specifically designed for farm workers and unschooled laborers in South Africa and beyond.

## 🌟 Features

### 📚 **Complete Learning Experience**
- **Interactive Courses**: Support for text, images, videos, and audio narration
- **Multi-language Support**: English, Zulu, Xhosa, and Afrikaans
- **Progressive Learning**: Track progress through course slides
- **Assessment System**: Multiple-choice quizzes with instant feedback
- **Digital Certificates**: Auto-generated certificates upon course completion

### 👥 **User Management**
- **Multiple Roles**: Admin, Training Provider, Client, and Learner roles
- **License Management**: Client-based licensing with user limits and expiration
- **Progress Tracking**: Real-time monitoring of learner progress
- **Multilingual Interface**: Switch languages on any screen

### 🛠️ **Admin Features**
- **Course Creation**: Full course builder with slide management
- **User Management**: Add and manage users across different roles
- **Analytics Dashboard**: System statistics and performance metrics
- **License Control**: Monitor and manage client licenses
- **Reports**: Generate completion and compliance reports

### 📱 **Mobile-Friendly Design**
- Fully responsive design optimized for smartphones and tablets
- Touch-friendly interfaces for ease of use
- Low data usage optimization
- Accessibility features for unschooled users

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies**
   ```bash
   cd lms
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173`

### Demo Credentials

**Learner Account:**
- Email: `john.doe@email.com`
- Password: (any password)

**Admin Account:**
- Email: `admin@lms.com`
- Password: (any password)

## 🏗️ Technical Architecture

### Frontend Stack
- **React 19** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Context API** for state management

### Project Structure
```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── learner/        # Learner-specific screens
│   ├── admin/          # Admin dashboard and management
│   └── ui/             # Reusable UI components
├── contexts/           # React Context providers
├── data/              # Mock data and types
└── lib/               # Utility functions
```

### Key Components

#### **Learner Experience**
- `LoginPage`: Multi-language authentication
- `LearnerDashboard`: Course overview and progress
- `CourseNavigator`: Chapter-based learning with progressive unlocking
- `ChapterViewer`: Interactive chapter content with slides
- `ChapterQuiz`: Chapter-end assessments with passing requirements
- `FinalExam`: Comprehensive timed examinations
- `Congratulations`: Achievement celebration with certificates
- `CertificatesPage`: Certificate management

#### **Admin Experience**
- `AdminDashboard`: System overview and analytics
- `CreateCourse`: Full course creation workflow
- User and license management interfaces

## 📊 Data Structure

The system uses a comprehensive mock data structure that includes:

- **Users**: Admin, providers, clients, and learners
- **Courses**: Multi-media course content with categories
- **Progress**: Real-time learner progress tracking
- **Certificates**: Digital certificate management
- **Translations**: Multi-language support
- **Clients**: License and subscription management

## 🌍 Internationalization

### Supported Languages
- **English** (en)
- **isiZulu** (zu) 
- **isiXhosa** (xh)
- **Afrikaans** (af)

### Translation System
- JSON-based translation files
- Dynamic language switching
- Contextual translations for UI and content
- Easy to extend with additional languages

## 🎯 Course Management

### Content Types Supported
- **Text Content**: Rich text with formatting
- **Images**: Visual learning materials
- **Videos**: Video-based training content
- **Audio Narration**: Voice-over support for accessibility

### Assessment Features
- Multiple-choice questions
- Configurable passing scores (default: 70%)
- Instant feedback and results
- Detailed answer explanations
- Certificate generation upon completion

## 📈 Admin Analytics

### Dashboard Metrics
- Total learners and active users
- Course completion rates
- Certificates issued
- License status and expiration alerts
- System health monitoring

### Reporting Features
- Completion reports by client/provider
- SETA compliance reporting
- Performance analytics
- Export capabilities (planned for production)

## 🔒 Security & Compliance

### Standards Alignment
- ISO 14001 (Environmental Management)
- ISO 45001 (Occupational Health & Safety)
- SETA compliance reporting ready

### Access Control
- Role-based permissions
- License-based access restrictions
- Session management
- Secure certificate generation

## 🚀 Production Deployment

### Build for Production
```bash
npm run build
```

### Environment Setup
The system is designed to work with:
- **Frontend**: Static hosting (cPanel, Netlify, Vercel)
- **Backend**: PHP REST APIs (as per project specification)
- **Database**: MySQL for production data
- **File Storage**: Server-based file management for courses and certificates

## 🎨 Customization

### Theming
- Built with Tailwind CSS for easy customization
- CSS custom properties for color schemes
- Dark mode support (configurable)
- Responsive breakpoints for all devices

### Content Management
- Admin interface for course creation
- File upload support for multimedia content
- Translation management interface
- License and user management tools

## 📚 Usage Examples

### Creating a New Course (Admin)
1. Login as admin
2. Navigate to Admin Dashboard
3. Click "Create Course"
4. Add course details, slides, and quiz questions
5. Save and publish

### Taking a Course (Learner)
1. Login as learner
2. View available courses on dashboard
3. Click "Start Course" or "Continue Course"
4. Progress through slides
5. Complete quiz to earn certificate

### Managing Users (Admin)
1. Access Admin Dashboard
2. Go to Users tab
3. Add new users or modify existing ones
4. Assign roles and client associations

## 🤝 Contributing

This is a demo application built according to the project specifications. For production use, consider:

1. **Backend Integration**: Connect to PHP/MySQL backend
2. **File Upload**: Implement actual file upload for course content
3. **Email Notifications**: Add email alerts for certificates and reminders
4. **Advanced Analytics**: Enhance reporting capabilities
5. **Mobile App**: Consider PWA features for offline access

## 📄 License

This project is built as a demonstration of HSE training platform capabilities. For commercial use, please ensure compliance with local regulations and licensing requirements.

## 💡 Key Benefits

- **Accessibility**: Designed for users with varying literacy levels
- **Scalability**: Supports multiple clients and thousands of users
- **Compliance**: Built for HSE industry standards
- **Multilingual**: Native support for South African languages
- **Mobile-First**: Optimized for smartphone usage
- **Cost-Effective**: Licensing model suitable for farms and NGOs

---

**Built with ❤️ for HSE Training Excellence**

## React + Vite Technical Details

### Development Stack
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
