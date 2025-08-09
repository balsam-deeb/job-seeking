# Survey API Documentation

## نظرة عامة
هذا التوثيق يغطي جميع endpoints المتعلقة بنظام الاستبيانات. النظام يدعم إنشاء استبيانات من قبل الـ employers والإجابة عليها من قبل الـ seekers، مع إحصائيات شاملة.

## Authentication
جميع الـ endpoints تتطلب JWT token في header:
```
Authorization: Bearer <your-jwt-token>
```

## أنواع الأسئلة المدعومة
- `text`: سؤال نصي
- `radio`: سؤال اختيار واحد من عدة خيارات
- `checkbox`: سؤال اختيار متعدد
- `number`: سؤال رقمي

---

## Employer Endpoints

### 1. إنشاء استبيان جديد
**POST** `/api/surveys/create`

**Headers:**
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Body:**
```json
{
  "title": "استبيان رضا الموظفين",
  "description": "نريد معرفة آرائكم حول بيئة العمل",
  "questions": [
    {
      "question": "ما هو عمرك؟",
      "type": "number",
      "required": true,
      "order": 1
    },
    {
      "question": "ما هو مجال عملك؟",
      "type": "radio",
      "options": ["تقني", "إداري", "مبيعات", "أخرى"],
      "required": true,
      "order": 2
    },
    {
      "question": "ما هي المهارات التي تمتلكها؟",
      "type": "checkbox",
      "options": ["برمجة", "تصميم", "كتابة", "ترجمة"],
      "required": false,
      "order": 3
    },
    {
      "question": "أخبرنا عن تجربتك في العمل",
      "type": "text",
      "required": false,
      "order": 4
    }
  ],
  "expiresAt": "2024-12-31T23:59:59.000Z",
  "targetSeekers": ["care", "restaurant"]
}
```

**Response:**
```json
{
  "message": "Survey created successfully",
  "survey": {
    "_id": "survey_id",
    "title": "استبيان رضا الموظفين",
    "description": "نريد معرفة آرائكم حول بيئة العمل",
    "employer": "employer_id",
    "questions": [...],
    "isActive": true,
    "expiresAt": "2024-12-31T23:59:59.000Z",
    "targetSeekers": ["care", "restaurant"],
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 2. الحصول على استبيانات الـ employer
**GET** `/api/surveys/employer`

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "surveys": [
    {
      "_id": "survey_id",
      "title": "استبيان رضا الموظفين",
      "description": "نريد معرفة آرائكم حول بيئة العمل",
      "employer": {
        "_id": "employer_id",
        "name": "شركة ABC",
        "email": "employer@example.com"
      },
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 3. الحصول على إحصائيات استبيان
**GET** `/api/surveys/statistics/:surveyId`

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "survey": {
    "_id": "survey_id",
    "title": "استبيان رضا الموظفين",
    "description": "نريد معرفة آرائكم حول بيئة العمل",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "statistics": {
    "totalResponses": 25,
    "questions": [
      {
        "question": "ما هو عمرك؟",
        "type": "number",
        "totalAnswers": 25,
        "average": 28.5,
        "min": 18,
        "max": 45,
        "allNumbers": [25, 30, 28, 35, ...]
      },
      {
        "question": "ما هو مجال عملك؟",
        "type": "radio",
        "totalAnswers": 25,
        "options": {
          "تقني": 12,
          "إداري": 8,
          "مبيعات": 3,
          "أخرى": 2
        }
      },
      {
        "question": "ما هي المهارات التي تمتلكها؟",
        "type": "checkbox",
        "totalAnswers": 25,
        "options": {
          "برمجة": 15,
          "تصميم": 8,
          "كتابة": 12,
          "ترجمة": 5
        }
      },
      {
        "question": "أخبرنا عن تجربتك في العمل",
        "type": "text",
        "totalAnswers": 20,
        "textAnswers": [
          "تجربة ممتازة في العمل مع فريق متعاون",
          "بيئة عمل إيجابية ومحفزة",
          "..."
        ]
      }
    ]
  }
}
```

### 4. تحديث حالة الاستبيان
**PUT** `/api/surveys/status/:surveyId`

**Headers:**
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Body:**
```json
{
  "isActive": false
}
```

**Response:**
```json
{
  "message": "Survey status updated successfully",
  "survey": {
    "_id": "survey_id",
    "isActive": false,
    ...
  }
}
```

### 5. حذف استبيان
**DELETE** `/api/surveys/:surveyId`

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "message": "Survey deleted successfully"
}
```

---

## Seeker Endpoints

### 1. الحصول على الاستبيانات المتاحة
**GET** `/api/surveys/available`

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "surveys": [
    {
      "_id": "survey_id",
      "title": "استبيان رضا الموظفين",
      "description": "نريد معرفة آرائكم حول بيئة العمل",
      "employer": {
        "_id": "employer_id",
        "name": "شركة ABC"
      },
      "isActive": true,
      "expiresAt": "2024-12-31T23:59:59.000Z",
      "hasResponded": false,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 2. الحصول على استبيان واحد
**GET** `/api/surveys/:surveyId`

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "survey": {
    "_id": "survey_id",
    "title": "استبيان رضا الموظفين",
    "description": "نريد معرفة آرائكم حول بيئة العمل",
    "employer": {
      "_id": "employer_id",
      "name": "شركة ABC",
      "email": "employer@example.com"
    },
    "questions": [
      {
        "_id": "question_id",
        "question": "ما هو عمرك؟",
        "type": "number",
        "required": true,
        "order": 1
      },
      {
        "_id": "question_id_2",
        "question": "ما هو مجال عملك؟",
        "type": "radio",
        "options": ["تقني", "إداري", "مبيعات", "أخرى"],
        "required": true,
        "order": 2
      }
    ],
    "isActive": true,
    "expiresAt": "2024-12-31T23:59:59.000Z"
  }
}
```

### 3. إرسال إجابة على استبيان
**POST** `/api/surveys/:surveyId/respond`

**Headers:**
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Body:**
```json
{
  "answers": [
    {
      "questionId": "question_id",
      "answer": 25
    },
    {
      "questionId": "question_id_2",
      "answer": "تقني"
    },
    {
      "questionId": "question_id_3",
      "answer": ["برمجة", "تصميم"]
    },
    {
      "questionId": "question_id_4",
      "answer": "تجربة ممتازة في العمل مع فريق متعاون"
    }
  ]
}
```

**Response:**
```json
{
  "message": "Survey response submitted successfully",
  "response": {
    "_id": "response_id",
    "survey": "survey_id",
    "seeker": "seeker_id",
    "answers": [...],
    "completedAt": "2024-01-01T12:00:00.000Z"
  }
}
```

---

## Admin Endpoints

### 1. الحصول على إحصائيات جميع الاستبيانات
**GET** `/api/surveys/admin/statistics`

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "statistics": [
    {
      "_id": "survey_id",
      "title": "استبيان رضا الموظفين",
      "description": "نريد معرفة آرائكم حول بيئة العمل",
      "employer": {
        "_id": "employer_id",
        "name": "شركة ABC",
        "email": "employer@example.com"
      },
      "isActive": true,
      "expiresAt": "2024-12-31T23:59:59.000Z",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "totalResponses": 25
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Title, description, and questions are required"
}
```

### 401 Unauthorized
```json
{
  "message": "Unauthorized: No token provided"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied. Employer role required."
}
```

### 404 Not Found
```json
{
  "message": "Survey not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "error": "Error details"
}
```

---

## ملاحظات مهمة

1. **التحقق من الصلاحية**: جميع الاستبيانات تتحقق من تاريخ انتهاء الصلاحية
2. **منع الإجابة المتكررة**: لا يمكن للـ seeker الإجابة على نفس الاستبيان مرتين
3. **الأسئلة المطلوبة**: يجب الإجابة على جميع الأسئلة المطلوبة
4. **النقاط**: يحصل الـ seeker على نقطتين لكل استبيان يجيب عليه
5. **الفلترة**: يتم عرض الاستبيانات حسب فئات عمل الـ seeker
6. **الحماية**: كل employer يمكنه الوصول فقط لاستبياناته
7. **الإحصائيات**: تتضمن تحليلات مفصلة لكل نوع سؤال 