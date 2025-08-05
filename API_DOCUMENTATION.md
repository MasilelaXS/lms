# HSE Micro-Learning Platform - API Documentation

## 📡 **API Overview**

The HSE Micro-Learning Platform provides a comprehensive REST API built with PHP for managing courses, users, progress tracking, and certification. The API is designed to be simple, secure, and scalable for multi-tenant educational platforms.

### **Base URL**
```
Production: https://api.hselearning.co.za/v1
Development: http://localhost/api/v1
```

### **Authentication**
```http
Authorization: Bearer {jwt_token}
Content-Type: application/json
Accept: application/json
```

---

## 🔐 **Authentication Endpoints**

### **User Login**
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john.doe@email.com",
  "password": "farmworker123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expires_in": 3600,
  "user": {
    "id": 6,
    "name": "John Doe",
    "email": "john.doe@email.com",
    "role": "learner",
    "client_id": 1,
    "language": "en",
    "client_name": "ABC Farm",
    "license_expiry": "2025-12-31",
    "license_valid": true
  }
}
```

### **Token Refresh**
```http
POST /auth/refresh
Authorization: Bearer {expired_token}
```

### **User Logout**
```http
POST /auth/logout
Authorization: Bearer {token}
```

---

## 👥 **User Management**

### **Get User Dashboard**
```http
GET /user/dashboard/{user_id}
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "name": "John Doe",
      "language": "en",
      "total_courses": 3,
      "completed_courses": 1,
      "certificates_earned": 1
    },
    "courses": [
      {
        "id": 1,
        "title": "Advanced Chemical Safety Management",
        "category": "Health & Safety",
        "progress_percentage": 100,
        "status": "completed",
        "completed_at": "2025-08-01T14:30:00Z",
        "total_chapters": 3,
        "completed_chapters": 3
      }
    ]
  }
}
```

### **Update User Profile**
```http
PUT /user/{user_id}
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "name": "John Doe",
  "language": "zu",
  "phone": "+27123456789"
}
```

---

## 📚 **Course Management**

### **Get Course List**
```http
GET /courses
Authorization: Bearer {token}
```

**Query Parameters:**
- `category` (optional): Filter by category (Health, Safety, Environment)
- `language` (optional): Language preference (en, zu, xh, af)
- `client_id` (optional): Filter by client (admin only)

### **Get Course Details**
```http
GET /course/{course_id}
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Advanced Chemical Safety Management",
    "description": "Comprehensive training on chemical safety protocols...",
    "category": "Health & Safety",
    "duration_minutes": 120,
    "chapters": [
      {
        "id": 1,
        "title": "Chemical Hazard Identification",
        "order": 1,
        "slides": [
          {
            "id": 1,
            "title": "Understanding Chemical Hazards",
            "content": "Chemical hazards are everywhere...",
            "image": "https://images.unsplash.com/photo-123",
            "narration": "Welcome to chemical hazard identification..."
          }
        ],
        "quiz": {
          "id": 1,
          "title": "Chemical Safety Quiz",
          "passing_score": 80,
          "time_limit": 15,
          "questions": [
            {
              "id": 1,
              "question": "What is the first step in chemical safety?",
              "options": [
                "Read the Safety Data Sheet",
                "Wear protective equipment",
                "Contact supervisor"
              ],
              "correct_answer": 0,
              "explanation": "Always read the SDS first..."
            }
          ]
        }
      }
    ],
    "final_exam": {
      "id": 1,
      "title": "Chemical Safety Final Exam",
      "passing_score": 85,
      "time_limit": 30,
      "questions": []
    }
  }
}
```

### **Create Course** (Admin Only)
```http
POST /admin/course
Authorization: Bearer {admin_token}
```

**Request Body:**
```json
{
  "title": "New Safety Course",
  "description": "Course description",
  "category": "Safety",
  "duration_minutes": 90,
  "chapters": [],
  "final_exam": {}
}
```

---

## 📊 **Progress Tracking**

### **Update Learning Progress**
```http
POST /progress/update
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "user_id": 6,
  "course_id": 1,
  "chapter_id": 1,
  "slide_id": 3,
  "time_spent": 120,
  "action": "slide_completed"
}
```

### **Submit Quiz Answer**
```http
POST /quiz/submit
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "user_id": 6,
  "course_id": 1,
  "chapter_id": 1,
  "quiz_id": 1,
  "answers": [
    {
      "question_id": 1,
      "selected_answer": 0,
      "time_spent": 30
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "score": 85,
    "passing_score": 80,
    "passed": true,
    "total_questions": 5,
    "correct_answers": 4,
    "results": [
      {
        "question_id": 1,
        "correct": true,
        "selected_answer": 0,
        "correct_answer": 0,
        "explanation": "Correct! Always read the SDS first..."
      }
    ],
    "chapter_unlocked": 2
  }
}
```

### **Submit Final Exam**
```http
POST /exam/submit
Authorization: Bearer {token}
```

---

## 🏆 **Certification**

### **Generate Certificate**
```http
POST /certificate/generate
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "user_id": 6,
  "course_id": 1,
  "final_score": 92,
  "completion_date": "2025-08-04T15:30:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "certificate_id": "HSE-2025-001234",
    "download_url": "/certificates/HSE-2025-001234.pdf",
    "issued_at": "2025-08-04T15:30:00Z",
    "expires_at": "2027-08-04T15:30:00Z",
    "verification_url": "https://verify.hselearning.co.za/HSE-2025-001234"
  }
}
```

### **Get User Certificates**
```http
GET /user/{user_id}/certificates
Authorization: Bearer {token}
```

---

## 📈 **Analytics & Reporting**

### **Admin System Stats**
```http
GET /admin/stats
Authorization: Bearer {admin_token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "total_learners": 1247,
    "active_learners_last_30_days": 892,
    "total_courses": 15,
    "completions_last_30_days": 456,
    "certificates_issued": 3421,
    "client_licenses": {
      "active": 34,
      "expiring_soon": 5,
      "expired": 2
    },
    "system_health": {
      "database_status": "healthy",
      "storage_usage": "45%",
      "backup_status": "up_to_date"
    }
  }
}
```

### **Completion Reports**
```http
GET /reports/completion
Authorization: Bearer {token}
```

**Query Parameters:**
- `client_id`: Filter by client
- `course_id`: Filter by course
- `date_from`: Start date (YYYY-MM-DD)
- `date_to`: End date (YYYY-MM-DD)
- `format`: Response format (json, csv, pdf)

### **SETA Compliance Report**
```http
GET /reports/seta
Authorization: Bearer {token}
```

---

## 🌍 **Multilingual Support**

### **Get Translations**
```http
GET /translations
```

**Query Parameters:**
- `lang`: Language code (en, zu, xh, af)
- `keys`: Specific translation keys (optional)

**Response:**
```json
{
  "success": true,
  "data": {
    "language": "zu",
    "translations": {
      "ui.welcome": "Sawubona",
      "ui.courses": "Izifundo",
      "ui.progress": "Inqubekelaphambili",
      "ui.certificates": "Izitifiketi",
      "course.chemical_safety": "Ukuphepha Kwamakhemikhali"
    }
  }
}
```

### **Update Translations** (Admin Only)
```http
POST /admin/translations
Authorization: Bearer {admin_token}
```

---

## 🔒 **License Management**

### **Validate License**
```http
GET /license/validate/{client_id}
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "client_id": 1,
    "license_type": "Professional",
    "max_users": 100,
    "active_users": 75,
    "expiry_date": "2025-12-31",
    "days_remaining": 149,
    "status": "active",
    "features": [
      "course_access",
      "certificate_generation", 
      "progress_tracking",
      "multilingual_support"
    ]
  }
}
```

### **Update License** (Admin Only)
```http
PUT /admin/license/{client_id}
Authorization: Bearer {admin_token}
```

---

## 🔍 **Search & Discovery**

### **Search Courses**
```http
GET /courses/search
Authorization: Bearer {token}
```

**Query Parameters:**
- `q`: Search query
- `category`: Filter by category
- `language`: Language preference
- `level`: Course difficulty level

---

## ⚠️ **Error Handling**

### **Standard Error Response**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email address format",
    "details": {
      "field": "email",
      "value": "invalid-email"
    }
  },
  "timestamp": "2025-08-04T15:30:00Z",
  "request_id": "req_abc123"
}
```

### **HTTP Status Codes**
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `422`: Validation Error
- `429`: Rate Limit Exceeded
- `500`: Internal Server Error

---

## 📝 **Rate Limiting**

### **Limits**
- **Authentication**: 5 requests per minute
- **General API**: 100 requests per minute
- **File Upload**: 10 requests per minute
- **Reports**: 20 requests per hour

### **Headers**
```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1630512000
```

---

## 🔧 **Development Tools**

### **API Testing**
```bash
# Using cURL
curl -X POST https://api.hselearning.co.za/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'

# Using Postman
# Import the provided Postman collection for complete API testing
```

### **SDK Libraries**
```javascript
// JavaScript SDK
import HSEApi from '@hselearning/sdk';

const client = new HSEApi({
  baseUrl: 'https://api.hselearning.co.za/v1',
  apiKey: 'your-api-key'
});

// Login user
const response = await client.auth.login({
  email: 'user@example.com',
  password: 'password'
});
```

---

## 📚 **Additional Resources**

- **Postman Collection**: [Download API Collection](./postman-collection.json)
- **OpenAPI Spec**: [Download OpenAPI 3.0 Specification](./openapi.yml)
- **SDK Documentation**: [View SDK Documentation](./sdk-docs.md)
- **Integration Examples**: [View Integration Examples](./integration-examples/)

---

**© 2025 HSE Learning Solutions. All rights reserved.**
