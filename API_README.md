# Dufuhs Hostel Management System - Backend API

## Overview
A RESTful API for managing university hostel operations including student registration, room allocation, and administrative functions.

## Features
- Student registration and authentication
- Hostel application management
- Room allocation system
- Admin dashboard
- Payment integration (future)
- Reporting and analytics

## Technology Stack
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: JWT tokens
- **Documentation**: Swagger/OpenAPI

## API Endpoints

### Authentication
- `POST /api/auth/register` - Student registration
- `POST /api/auth/login` - Student login
- `POST /api/auth/admin/login` - Admin login

### Students
- `GET /api/students/profile` - Get student profile
- `PUT /api/students/profile` - Update student profile
- `POST /api/students/applications` - Submit hostel application

### Applications
- `GET /api/applications/:id` - Get application details
- `PUT /api/applications/:id` - Update application status
- `GET /api/applications` - List applications (admin)

### Rooms
- `GET /api/rooms` - Get available rooms
- `POST /api/rooms/allocate` - Allocate room to student
- `PUT /api/rooms/:id` - Update room status

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/students` - Manage students
- `GET /api/admin/reports` - Generate reports

## Database Schema

### Students
```json
{
  "registrationNumber": "dufuhs/cs/2024/001",
  "name": "John Doe",
  "email": "john@university.edu",
  "department": "Computer Science",
  "year": 1,
  "hostelAllocated": "A-101",
  "status": "active"
}
```

### Applications
```json
{
  "studentId": "...",
  "hostelType": "boys/girls",
  "roomType": "standard/premium",
  "status": "pending/approved/rejected",
  "submittedAt": "2024-01-01T00:00:00Z"
}
```

## Setup Instructions

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up MongoDB connection
4. Configure environment variables
5. Run the server: `npm start`

## Integration with Frontend

The API can be integrated with your existing frontend by:

1. Replacing mock form submissions with actual API calls
2. Adding JWT token management for authentication
3. Implementing real-time room availability
4. Adding admin panel for hostel management

Would you like me to implement this backend API system?