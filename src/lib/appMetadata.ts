/**
 * HSE Micro-Learning Platform - Application Metadata
 * Comprehensive metadata and configuration for the HSE training platform
 * Created: August 4, 2025
 */

export const APP_METADATA = {
  // Application Identity
  name: "HSE Micro-Learning Platform",
  shortName: "HSE Learning",
  version: "1.0.0",
  buildNumber: "2025.08.04.001",
  description: "Comprehensive Health, Safety & Environmental (HSE) micro-learning platform designed for farm workers and unschooled laborers in South Africa and beyond.",
  
  // Technical Specifications
  technologies: {
    frontend: {
      framework: "React 19",
      language: "TypeScript",
      bundler: "Vite",
      styling: "Tailwind CSS",
      uiLibrary: "shadcn/ui",
      stateManagement: "React Context API",
      routing: "React Router",
      icons: "Lucide React"
    },
    backend: {
      language: "PHP",
      apiType: "REST APIs",
      database: "MySQL",
      hosting: "cPanel Compatible",
      authentication: "JWT Tokens"
    }
  },

  // Platform Features
  features: {
    core: [
      "Chapter-based micro-learning",
      "Progressive course unlocking",
      "Mandatory quiz system",
      "Timed final examinations",
      "Automatic certificate generation",
      "Multilingual content support",
      "Mobile-responsive design",
      "Real-time progress tracking"
    ],
    advanced: [
      "ISO 14001 & ISO 45001 compliance ready",
      "SETA accreditation support",
      "Advanced analytics dashboard",
      "License management system",
      "Multi-tenant architecture",
      "Comprehensive reporting",
      "Audio narration support",
      "Low-bandwidth optimization"
    ]
  },

  // User Roles & Permissions
  userRoles: {
    admin: {
      name: "System Administrator",
      permissions: [
        "Full system access",
        "Course creation and management",
        "User management",
        "License management",
        "System reports and analytics",
        "Translation management"
      ]
    },
    provider: {
      name: "Training Provider",
      permissions: [
        "Learner management",
        "Course assignment",
        "Progress tracking",
        "Generate reports",
        "Certificate management"
      ]
    },
    client: {
      name: "Corporate Client",
      permissions: [
        "Team member management",
        "Progress monitoring",
        "License overview",
        "Download reports"
      ]
    },
    learner: {
      name: "Farm Worker / Learner",
      permissions: [
        "Access assigned courses",
        "Take quizzes and exams",
        "View progress",
        "Download certificates",
        "Change language preferences"
      ]
    }
  },

  // Supported Languages
  languages: {
    supported: [
      { code: "en", name: "English", nativeName: "English", region: "Global" },
      { code: "zu", name: "Zulu", nativeName: "isiZulu", region: "South Africa" },
      { code: "xh", name: "Xhosa", nativeName: "isiXhosa", region: "South Africa" },
      { code: "af", name: "Afrikaans", nativeName: "Afrikaans", region: "South Africa" }
    ],
    default: "en",
    translationSystem: "JSON-based with dynamic loading"
  },

  // Course Categories
  categories: {
    health: {
      name: "Health & Safety",
      description: "Personal health, workplace safety, and injury prevention",
      color: "red",
      icon: "Heart"
    },
    safety: {
      name: "Safety Protocols",
      description: "Equipment safety, emergency procedures, and risk management",
      color: "yellow",
      icon: "Shield"
    },
    environment: {
      name: "Environmental Protection",
      description: "Environmental compliance, sustainability, and conservation",
      color: "green",
      icon: "Leaf"
    }
  },

  // Assessment Configuration
  assessment: {
    chapterQuiz: {
      passingScore: 80,
      timeLimit: 15, // minutes
      retryPolicy: "unlimited",
      feedbackType: "immediate"
    },
    finalExam: {
      passingScore: 85,
      timeLimit: 30, // minutes
      retryPolicy: "after_24_hours",
      questionPool: "randomized"
    }
  },

  // Compliance Standards
  compliance: {
    standards: [
      {
        name: "ISO 14001",
        description: "Environmental Management Systems",
        version: "2015",
        applicableModules: ["environment"]
      },
      {
        name: "ISO 45001",
        description: "Occupational Health and Safety Management Systems",
        version: "2018",
        applicableModules: ["health", "safety"]
      }
    ],
    accreditation: {
      seta: {
        supported: true,
        reportingReady: true,
        cpd: "optional"
      }
    }
  },

  // Performance Optimization
  performance: {
    imageOptimization: {
      provider: "Unsplash",
      maxSize: "800x600",
      format: "WebP fallback to JPEG",
      lazyLoading: true
    },
    caching: {
      strategy: "Cache-first for static assets",
      duration: "30 days",
      api: "No cache for dynamic content"
    },
    bandwidth: {
      target: "Low-bandwidth optimization",
      compression: "Gzip enabled",
      minification: "CSS/JS minified"
    }
  },

  // Business Model
  monetization: {
    models: [
      {
        type: "License per User",
        description: "Annual licensing based on active user count",
        target: "Small to medium farms"
      },
      {
        type: "Site License",
        description: "Unlimited users for single location",
        target: "Large agricultural operations"
      },
      {
        type: "Corporate Subscription",
        description: "Multi-site enterprise licensing",
        target: "Agricultural corporations and NGOs"
      }
    ],
    pricing: {
      currency: "ZAR",
      billing: "Annual",
      certification: "Optional premium fee"
    }
  },

  // Contact and Support
  contact: {
    developer: "HSE Learning Solutions",
    email: "support@hselearning.co.za",
    website: "https://hselearning.co.za",
    supportHours: "08:00 - 17:00 SAST (Monday - Friday)"
  },

  // Version History
  changelog: [
    {
      version: "1.0.0",
      date: "2025-08-04",
      changes: [
        "Initial release",
        "Complete course management system",
        "Multilingual support implementation",
        "Progressive learning with mandatory assessments",
        "Certificate generation system",
        "Admin dashboard with analytics"
      ]
    }
  ],

  // Development Information
  development: {
    buildDate: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
    repository: "HSE-Micro-Learning-Platform",
    license: "Commercial License",
    maintainer: "HSE Development Team"
  }
} as const;

// Helper functions for metadata access
export const getAppVersion = () => APP_METADATA.version;
export const getSupportedLanguages = () => APP_METADATA.languages.supported;
export const getFeatureList = () => [...APP_METADATA.features.core, ...APP_METADATA.features.advanced];
export const getComplianceStandards = () => APP_METADATA.compliance.standards;
export const getAssessmentConfig = () => APP_METADATA.assessment;

// Type definitions for TypeScript
export type UserRole = keyof typeof APP_METADATA.userRoles;
export type SupportedLanguage = typeof APP_METADATA.languages.supported[number];
export type CourseCategory = keyof typeof APP_METADATA.categories;
export type ComplianceStandard = typeof APP_METADATA.compliance.standards[number];

export default APP_METADATA;
