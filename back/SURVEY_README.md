# نظام الاستبيانات - دليل سريع

## نظرة عامة
تم إنشاء نظام استبيانات متكامل يدعم:
- إنشاء استبيانات من قبل الـ employers
- الإجابة على الاستبيانات من قبل الـ seekers
- إحصائيات مفصلة للـ employers والـ admins
- أنواع أسئلة متعددة: text, radio, checkbox, number

## الملفات المضافة

### النماذج (Models)
- `Models/SurveyModel.js` - نموذج الاستبيان
- `Models/SurveyResponseModel.js` - نموذج إجابات الاستبيان

### Middleware
- `Middleware/roleMiddleware.js` - التحقق من أدوار المستخدمين

### Controller
- `Controller/surveyController.js` - جميع عمليات الاستبيانات

### Routes
- `Routes/surveyRoutes.js` - مسارات API

### التوثيق
- `SURVEY_API_DOCUMENTATION.md` - توثيق شامل للـ API

## التثبيت والتشغيل

### 1. تشغيل الخادم
```bash
npm run dev
```

### 2. إنشاء بيانات تجريبية
```bash
# إنشاء بيانات المستخدمين الأساسية
npm run seed

# إنشاء استبيانات تجريبية
npm run seed:surveys
```

## استخدام النظام

### للـ Employer
1. **إنشاء استبيان جديد**
   ```
   POST /api/surveys/create
   ```

2. **عرض استبياناتي**
   ```
   GET /api/surveys/employer
   ```

3. **عرض إحصائيات استبيان**
   ```
   GET /api/surveys/statistics/:surveyId
   ```

4. **تحديث حالة الاستبيان**
   ```
   PUT /api/surveys/status/:surveyId
   ```

5. **حذف استبيان**
   ```
   DELETE /api/surveys/:surveyId
   ```

### للـ Seeker
1. **عرض الاستبيانات المتاحة**
   ```
   GET /api/surveys/available
   ```

2. **عرض استبيان واحد**
   ```
   GET /api/surveys/:surveyId
   ```

3. **الإجابة على استبيان**
   ```
   POST /api/surveys/:surveyId/respond
   ```

### للـ Admin
1. **عرض إحصائيات جميع الاستبيانات**
   ```
   GET /api/surveys/admin/statistics
   ```

## أنواع الأسئلة المدعومة

### 1. Text (نصي)
```json
{
  "question": "أخبرنا عن تجربتك",
  "type": "text",
  "required": false,
  "order": 1
}
```

### 2. Number (رقمي)
```json
{
  "question": "ما هو عمرك؟",
  "type": "number",
  "required": true,
  "order": 1
}
```

### 3. Radio (اختيار واحد)
```json
{
  "question": "ما هو مجال عملك؟",
  "type": "radio",
  "options": ["تقني", "إداري", "مبيعات"],
  "required": true,
  "order": 2
}
```

### 4. Checkbox (اختيار متعدد)
```json
{
  "question": "ما هي المهارات التي تمتلكها؟",
  "type": "checkbox",
  "options": ["برمجة", "تصميم", "كتابة"],
  "required": false,
  "order": 3
}
```

## مثال على إنشاء استبيان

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

## الميزات الرئيسية

1. **الحماية**: JWT authentication مع التحقق من الأدوار
2. **الفلترة**: عرض الاستبيانات حسب فئات عمل الـ seeker
3. **منع التكرار**: لا يمكن الإجابة على نفس الاستبيان مرتين
4. **النقاط**: يحصل الـ seeker على نقطتين لكل استبيان
5. **الإحصائيات**: تحليلات مفصلة لكل نوع سؤال
6. **تاريخ انتهاء الصلاحية**: التحقق التلقائي من صلاحية الاستبيان

## ملاحظات مهمة

- جميع الـ endpoints تتطلب JWT token
- الـ employer يمكنه الوصول فقط لاستبياناته
- الـ seeker يحصل على نقاط عند الإجابة على الاستبيانات
- الإحصائيات تتضمن تحليلات مفصلة لكل نوع سؤال
- النظام يدعم الفلترة حسب فئات العمل 