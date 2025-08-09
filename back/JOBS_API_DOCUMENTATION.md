# Jobs API Documentation

## Overview
This API provides all the necessary operations for managing jobs in the system, including creating jobs, applying for them, and managing them.

## Basic Routes

### 1. Create New Job
**POST** `/api/jobs`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "title": "Restaurant Job",
  "description": "Looking for employees to work in restaurant",
  "category": "restaurant",
  "workType": "daily",
  "shift": "morning",
  "date": "2024-01-15T08:00:00.000Z",
  "salary": 500,
  "location": {
    "type": "Point",
    "coordinates": [31.9539, 35.9106]
  },
  "employerId": "64f1234567890abcdef12345"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Job created successfully",
  "data": {
    "_id": "64f1234567890abcdef12346",
    "title": "Restaurant Job",
    "description": "Looking for employees to work in restaurant",
    "category": "restaurant",
    "workType": "daily",
    "shift": "morning",
    "date": "2024-01-15T08:00:00.000Z",
    "salary": 500,
    "location": {
      "type": "Point",
      "coordinates": [31.9539, 35.9106]
    },
    "employerId": "64f1234567890abcdef12345",
    "applicants": [],
    "createdAt": "2024-01-01T10:00:00.000Z",
    "updatedAt": "2024-01-01T10:00:00.000Z"
  }
}
```

### 2. Get All Jobs
**GET** `/api/jobs`

**Query Parameters:**
- `category`: Job category (care, restaurant, shop, delivery)
- `workType`: Work type (daily, temporary)
- `shift`: Shift (morning, evening, full)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

**Example:**
```
GET /api/jobs?category=restaurant&workType=daily&page=1&limit=5
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64f1234567890abcdef12346",
      "title": "Restaurant Job",
      "description": "Looking for employees to work in restaurant",
      "category": "restaurant",
      "workType": "daily",
      "shift": "morning",
      "date": "2024-01-15T08:00:00.000Z",
      "salary": 500,
      "location": {
        "type": "Point",
        "coordinates": [31.9539, 35.9106]
      },
      "employerId": {
        "_id": "64f1234567890abcdef12345",
        "name": "Ahmed Mohamed",
        "email": "ahmed@example.com",
        "phone": "0791234567"
      },
      "applicants": [],
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-01T10:00:00.000Z"
    }
  ],
  "totalPages": 5,
  "currentPage": 1,
  "totalJobs": 50
}
```

### 3. Get Job by ID
**GET** `/api/jobs/:id`

**Example:**
```
GET /api/jobs/64f1234567890abcdef12346
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "64f1234567890abcdef12346",
    "title": "Restaurant Job",
    "description": "Looking for employees to work in restaurant",
    "category": "restaurant",
    "workType": "daily",
    "shift": "morning",
    "date": "2024-01-15T08:00:00.000Z",
    "salary": 500,
    "location": {
      "type": "Point",
      "coordinates": [31.9539, 35.9106]
    },
    "employerId": {
      "_id": "64f1234567890abcdef12345",
      "name": "Ahmed Mohamed",
      "email": "ahmed@example.com",
      "phone": "0791234567"
    },
    "applicants": [
      {
        "userId": "64f1234567890abcdef12347",
        "status": "pending",
        "rating": null
      }
    ],
    "createdAt": "2024-01-01T10:00:00.000Z",
    "updatedAt": "2024-01-01T10:00:00.000Z"
  }
}
```

### 4. Update Job
**PUT** `/api/jobs/:id`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "title": "Updated Restaurant Job",
  "salary": 600,
  "description": "Looking for employees to work in restaurant - Updated"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Job updated successfully",
  "data": {
    "_id": "64f1234567890abcdef12346",
    "title": "Updated Restaurant Job",
    "description": "Looking for employees to work in restaurant - Updated",
    "category": "restaurant",
    "workType": "daily",
    "shift": "morning",
    "date": "2024-01-15T08:00:00.000Z",
    "salary": 600,
    "location": {
      "type": "Point",
      "coordinates": [31.9539, 35.9106]
    },
    "employerId": {
      "_id": "64f1234567890abcdef12345",
      "name": "Ahmed Mohamed",
      "email": "ahmed@example.com",
      "phone": "0791234567"
    },
    "applicants": [],
    "createdAt": "2024-01-01T10:00:00.000Z",
    "updatedAt": "2024-01-01T11:00:00.000Z"
  }
}
```

### 5. Delete Job
**DELETE** `/api/jobs/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Job deleted successfully"
}
```

## Job Application Routes

### 6. Apply for Job
**POST** `/api/jobs/:jobId/apply`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "userId": "64f1234567890abcdef12347"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "pointsEarned": 2,
  "totalPoints": 12
}
```

### 7. Update Applicant Status
**PUT** `/api/jobs/:jobId/applicants/:userId/status`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Body:**
```json
{
  "status": "accepted"
}
```

**Status Options:**
- `pending`: Pending
- `accepted`: Accepted
- `rejected`: Rejected
- `completed`: Completed

**Response:**
```json
{
  "success": true,
  "message": "Applicant status updated successfully",
  "pointsEarned": 5,
  "totalPoints": 17
}
```

## Search and Filter Routes

### 8. Search by Location
**GET** `/api/jobs/search/location`

**Query Parameters:**
- `longitude`: Longitude (required)
- `latitude`: Latitude (required)
- `maxDistance`: Maximum distance in meters (default: 10000)

**Example:**
```
GET /api/jobs/search/location?longitude=31.9539&latitude=35.9106&maxDistance=5000
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64f1234567890abcdef12346",
      "title": "Restaurant Job",
      "description": "Looking for employees to work in restaurant",
      "category": "restaurant",
      "workType": "daily",
      "shift": "morning",
      "date": "2024-01-15T08:00:00.000Z",
      "salary": 500,
      "location": {
        "type": "Point",
        "coordinates": [31.9539, 35.9106]
      },
      "employerId": {
        "_id": "64f1234567890abcdef12345",
        "name": "Ahmed Mohamed",
        "email": "ahmed@example.com",
        "phone": "0791234567"
      },
      "applicants": [],
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-01T10:00:00.000Z"
    }
  ],
  "count": 1
}
```

### 9. Employer Jobs
**GET** `/api/jobs/employer/:employerId`

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

**Example:**
```
GET /api/jobs/employer/64f1234567890abcdef12345?page=1&limit=5
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64f1234567890abcdef12346",
      "title": "Restaurant Job",
      "description": "Looking for employees to work in restaurant",
      "category": "restaurant",
      "workType": "daily",
      "shift": "morning",
      "date": "2024-01-15T08:00:00.000Z",
      "salary": 500,
      "location": {
        "type": "Point",
        "coordinates": [31.9539, 35.9106]
      },
      "employerId": {
        "_id": "64f1234567890abcdef12345",
        "name": "Ahmed Mohamed",
        "email": "ahmed@example.com",
        "phone": "0791234567"
      },
      "applicants": [
        {
          "userId": {
            "_id": "64f1234567890abcdef12347",
            "name": "John Doe",
            "email": "john@example.com",
            "phone": "0791234568"
          },
          "status": "pending",
          "rating": null
        }
      ],
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-01T10:00:00.000Z"
    }
  ],
  "totalPages": 2,
  "currentPage": 1,
  "totalJobs": 8
}
```

### 10. Get Job Applicants
**GET** `/api/jobs/:jobId/applicants`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status`: Filter by applicant status (optional)

**Example:**
```
GET /api/jobs/64f1234567890abcdef12346/applicants?status=pending
```

**Response:**
```json
{
  "success": true,
  "data": {
    "job": {
      "_id": "64f1234567890abcdef12346",
      "title": "Restaurant Job",
      "category": "restaurant",
      "employerId": {
        "_id": "64f1234567890abcdef12345",
        "name": "Ahmed Mohamed",
        "email": "ahmed@example.com",
        "phone": "0791234567"
      }
    },
    "applicants": [
      {
        "userId": {
          "_id": "64f1234567890abcdef12347",
          "name": "John Doe",
          "email": "john@example.com",
          "phone": "0791234568"
        },
        "status": "pending",
        "rating": null
      },
      {
        "userId": {
          "_id": "64f1234567890abcdef12348",
          "name": "Jane Smith",
          "email": "jane@example.com",
          "phone": "0791234569"
        },
        "status": "accepted",
        "rating": 4
      }
    ],
    "totalApplicants": 2,
    "filteredApplicants": 1
  }
}
```

### 11. Get Applicant Statistics
**GET** `/api/jobs/:jobId/applicants/stats`

**Headers:**
```
Authorization: Bearer <token>
```

**Example:**
```
GET /api/jobs/64f1234567890abcdef12346/applicants/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "jobId": "64f1234567890abcdef12346",
    "jobTitle": "Restaurant Job",
    "stats": {
      "total": 5,
      "pending": 2,
      "accepted": 1,
      "rejected": 1,
      "completed": 1
    }
  }
}
```

### 12. Get Personalized Jobs for User
**GET** `/api/jobs/personalized/:userId`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `includeLocation`: Include location-based filtering (default: false)
- `shift`: Filter by shift (morning, evening, full)
- `date`: Filter by specific date (YYYY-MM-DD format)
- `workType`: Filter by work type (daily, temporary)

**Examples:**
```
# Basic personalized jobs
GET /api/jobs/personalized/64f1234567890abcdef12347

# With location filtering
GET /api/jobs/personalized/64f1234567890abcdef12347?includeLocation=true

# With shift filter
GET /api/jobs/personalized/64f1234567890abcdef12347?shift=morning

# With date filter
GET /api/jobs/personalized/64f1234567890abcdef12347?date=2024-01-15

# With work type filter
GET /api/jobs/personalized/64f1234567890abcdef12347?workType=daily

# Combined filters
GET /api/jobs/personalized/64f1234567890abcdef12347?shift=morning&workType=daily&date=2024-01-15&includeLocation=true
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "64f1234567890abcdef12347",
      "jobCategories": ["restaurant", "delivery"],
      "hasLocation": true
    },
    "jobs": [
      {
        "_id": "64f1234567890abcdef12346",
        "title": "Restaurant Waiter",
        "description": "Looking for experienced waiter",
        "category": "restaurant",
        "workType": "daily",
        "shift": "morning",
        "date": "2024-01-15T08:00:00.000Z",
        "salary": 500,
        "location": {
          "type": "Point",
          "coordinates": [31.9539, 35.9106]
        },
        "employerId": {
          "_id": "64f1234567890abcdef12345",
          "name": "Ahmed Mohamed",
          "email": "ahmed@example.com",
          "phone": "0791234567"
        },
        "applicants": [],
        "createdAt": "2024-01-01T10:00:00.000Z",
        "updatedAt": "2024-01-01T10:00:00.000Z"
      }
    ],
    "totalPages": 3,
    "currentPage": 1,
    "totalJobs": 25,
    "matchedCategories": ["restaurant", "delivery"],
    "appliedFilters": {
      "shift": "morning",
      "date": "2024-01-15",
      "workType": "daily",
      "includeLocation": true
    }
  }
}
```

### 13. Get Recommended Jobs for User
**GET** `/api/jobs/recommended/:userId`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

**Example:**
```
GET /api/jobs/recommended/64f1234567890abcdef12347?page=1&limit=5
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "64f1234567890abcdef12347",
      "jobCategories": ["restaurant", "delivery"],
      "hasLocation": true
    },
    "jobs": [
      {
        "_id": "64f1234567890abcdef12346",
        "title": "Restaurant Waiter",
        "description": "Looking for experienced waiter",
        "category": "restaurant",
        "workType": "daily",
        "shift": "morning",
        "date": "2024-01-15T08:00:00.000Z",
        "salary": 500,
        "location": {
          "type": "Point",
          "coordinates": [31.9539, 35.9106]
        },
        "employerId": {
          "_id": "64f1234567890abcdef12345",
          "name": "Ahmed Mohamed",
          "email": "ahmed@example.com",
          "phone": "0791234567"
        },
        "applicants": [],
        "createdAt": "2024-01-01T10:00:00.000Z",
        "updatedAt": "2024-01-01T10:00:00.000Z",
        "score": 28
      }
    ],
    "totalPages": 3,
    "currentPage": 1,
    "totalJobs": 25,
    "matchedCategories": ["restaurant", "delivery"]
  }
}
```

### 14. Get User Points
**GET** `/api/jobs/points/:userId`

**Headers:**
```
Authorization: Bearer <token>
```

**Example:**
```
GET /api/jobs/points/64f1234567890abcdef12347
```

**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "64f1234567890abcdef12347",
    "name": "John Doe",
    "points": 12,
    "role": "seeker"
  }
}
```

### 15. Get Points Leaderboard
**GET** `/api/jobs/points/leaderboard`

**Query Parameters:**
- `limit`: Number of top users to return (default: 10)

**Example:**
```
GET /api/jobs/points/leaderboard?limit=5
```

**Response:**
```json
{
  "success": true,
  "data": {
    "leaderboard": [
      {
        "_id": "64f1234567890abcdef12347",
        "name": "John Doe",
        "points": 25
      },
      {
        "_id": "64f1234567890abcdef12348",
        "name": "Jane Smith",
        "points": 20
      },
      {
        "_id": "64f1234567890abcdef12349",
        "name": "Mike Johnson",
        "points": 15
      }
    ],
    "totalUsers": 3
  }
}
```

## Status Codes

- `200`: Request successful
- `201`: Item created successfully
- `400`: Bad request - invalid data
- `401`: Unauthorized (requires login)
- `404`: Item not found
- `500`: Server error

## Data Types

### Categories
- `care`: Care
- `restaurant`: Restaurants
- `shop`: Shops
- `delivery`: Delivery

### Work Types
- `daily`: Daily
- `temporary`: Temporary

### Shifts
- `morning`: Morning
- `evening`: Evening
- `full`: Full time

### Applicant Status
- `pending`: Pending
- `accepted`: Accepted
- `rejected`: Rejected
- `completed`: Completed

## Personalized Job Recommendations

### How It Works

The system provides personalized job recommendations based on:

1. **User Job Categories**: Jobs matching user's selected categories
2. **Location Proximity**: Jobs near user's location (if available)
3. **Job Freshness**: Recently posted jobs get higher priority
4. **Scoring Algorithm**: Combines multiple factors for optimal recommendations

### Scoring System

Jobs are scored based on:
- **Base Score**: 10 points for category match
- **Exact Match**: +5 points for exact category match
- **Location Bonus**: +15 points for very close jobs, +10 for close, +5 for moderate distance
- **Recency Bonus**: +3 points for jobs posted today, +2 for this week, +1 for this month

### User Job Categories

Users can select multiple job categories:
- `care`: Care services
- `restaurant`: Restaurant jobs
- `shop`: Shop/retail jobs
- `delivery`: Delivery jobs

### API Endpoints

1. **Personalized Jobs**: Advanced filtering by user categories with additional filters
2. **Recommended Jobs**: Advanced scoring and ranking system
3. **Points System**: User points and leaderboard management

### Points System

The system includes a points-based gamification system for job seekers:

#### Points Earning:
- **Account Creation**: +5 points (automatic for new seekers)
- **Job Application**: +2 points per application
- **Application Accepted**: +5 points when application is approved

#### Points Features:
- **User Points**: Track individual user points
- **Leaderboard**: View top users by points
- **Automatic Updates**: Points are added automatically based on actions

#### Points Rules:
- Only available for users with role "seeker"
- Points are cumulative and never decrease
- Points are earned for positive actions only

### Advanced Filtering Options

The personalized jobs endpoint supports multiple filter combinations:

#### Filter Types:
- **shift**: Filter by work shift (morning, evening, full)
- **date**: Filter by specific date (YYYY-MM-DD format)
- **workType**: Filter by work type (daily, temporary)
- **includeLocation**: Enable location-based filtering

#### Filter Combinations:
- Single filter: `?shift=morning`
- Multiple filters: `?shift=morning&workType=daily`
- Date-specific: `?date=2024-01-15`
- Location-based: `?includeLocation=true`
- Complete filtering: `?shift=morning&workType=daily&date=2024-01-15&includeLocation=true`

#### Date Filtering:
- Uses exact date matching (full day)
- Format: YYYY-MM-DD
- Example: `2024-01-15` matches all jobs on January 15, 2024

## Important Notes

1. All routes that require authentication need `Authorization` header with Bearer token
2. Location must be in GeoJSON Point format with coordinates [longitude, latitude]
3. Applying for a job requires userId in request body
4. Updating applicant status requires status in request body
5. Location search uses MongoDB geospatial queries
6. All dates must be in ISO 8601 format
7. Users must have job categories defined in their profile to get personalized recommendations 