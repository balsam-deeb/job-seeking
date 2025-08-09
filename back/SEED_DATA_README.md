# Seed Data for Temporary Jobs API

## Overview
This script generates sample data for testing the Temporary Jobs API. It creates users, jobs, and applications with realistic data.

## What Gets Created

### 👥 Users (20 total)
- **15 Seekers**: Job seekers with profiles, categories, and points
- **5 Employers**: Job creators who post jobs

### 💼 Jobs (30 total)
- Various job titles and descriptions
- Different categories: care, restaurant, shop, delivery
- Random salaries (200-700 JD)
- Different work types: daily, temporary
- Various shifts: morning, evening, full
- Locations across Amman

### 📝 Applications
- 1-5 applicants per job
- Various statuses: pending, accepted, rejected, completed
- Ratings for completed jobs

## How to Run

### 1. Make sure you have the .env file
```env
data=mongodb+srv://Aya:123@cluster0.vsngr1a.mongodb.net/temporary-jobs?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=30d
PORT=3001
NODE_ENV=development
```

### 2. Run the seeding script
```bash
npm run seed
```

### 3. Start the server
```bash
npm start
```

## Sample Data Details

### 🔐 Login Credentials
All users have the same password: `password123`

### 📧 Sample Emails
- ahmed.mohamed@example.com
- fatima.ali@example.com
- omar.hassan@example.com
- aisha.khalil@example.com
- youssef.ibrahim@example.com
- ... and more

### 📱 Sample Phones
- 0791234567
- 0791234568
- 0791234569
- ... and more

### 🎯 User Types

#### Seekers (15 users)
- Have job categories (1-3 categories each)
- Have points (5-55 points)
- Have locations in Amman
- Can apply for jobs

#### Employers (5 users)
- Can create jobs
- Have phone numbers
- Are approved by default

### 💼 Job Categories
- **care**: Care services
- **restaurant**: Restaurant jobs
- **shop**: Shop/retail jobs
- **delivery**: Delivery jobs

### ⏰ Work Types
- **daily**: Daily work
- **temporary**: Temporary work

### 🌅 Shifts
- **morning**: Morning shift
- **evening**: Evening shift
- **full**: Full time

## Testing the API

### 1. Login as a seeker
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ahmed.mohamed@example.com",
    "password": "password123"
  }'
```

### 2. Get personalized jobs
```bash
curl -X GET "http://localhost:3001/api/jobs/personalized/USER_ID?shift=morning&workType=daily" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 3. Get all jobs
```bash
curl -X GET "http://localhost:3001/api/jobs?category=restaurant&page=1&limit=5"
```

### 4. Get user points
```bash
curl -X GET "http://localhost:3001/api/jobs/points/USER_ID" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 5. Get leaderboard
```bash
curl -X GET "http://localhost:3001/api/jobs/points/leaderboard?limit=10"
```

## Sample API Tests

### Create a new job (as employer)
```bash
curl -X POST http://localhost:3001/api/jobs \
  -H "Authorization: Bearer EMPLOYER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Restaurant Job",
    "description": "Looking for experienced waiter",
    "category": "restaurant",
    "workType": "daily",
    "shift": "morning",
    "date": "2024-02-15T08:00:00.000Z",
    "salary": 500,
    "location": {
      "type": "Point",
      "coordinates": [35.9106, 31.9539]
    },
    "employerId": "EMPLOYER_ID"
  }'
```

### Apply for a job (as seeker)
```bash
curl -X POST "http://localhost:3001/api/jobs/JOB_ID/apply" \
  -H "Authorization: Bearer SEEKER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "SEEKER_ID"
  }'
```

### Update applicant status (as employer)
```bash
curl -X PUT "http://localhost:3001/api/jobs/JOB_ID/applicants/SEEKER_ID/status" \
  -H "Authorization: Bearer EMPLOYER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "accepted"
  }'
```

## Data Statistics

After running the seed script, you'll see:
- 20 users created
- 30 jobs created
- Multiple applications per job
- Points distributed among seekers
- Various job categories and types

## Notes

- All data is randomly generated but realistic
- Locations are spread across Amman
- Dates are within the next 30 days
- Salaries range from 200-700 JD
- Points range from 5-55 for seekers
- All users are approved by default

## Troubleshooting

### If seeding fails:
1. Check your MongoDB Atlas connection
2. Ensure your .env file is correct
3. Check if the database exists
4. Verify network access in MongoDB Atlas

### If API tests fail:
1. Make sure the server is running
2. Check that you're using the correct user IDs
3. Verify your JWT tokens are valid
4. Check the API documentation for correct endpoints 