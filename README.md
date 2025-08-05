# User CRUD API

A RESTful API that performs Create, Read, Update, and Delete operations on a user resource using in-memory storage.

## Features

- ✅ **Create User** - POST /users
- ✅ **Get All Users** - GET /users  
- ✅ **Get Single User** - GET /users/:id
- ✅ **Update User** - PUT /users/:id
- ✅ **Delete User** - DELETE /users/:id
- ✅ **Input Validation** - Email format, required fields, age range
- ✅ **Error Handling** - Proper HTTP status codes and error messages
- ✅ **CORS Support** - Cross-origin requests enabled

## Installation

1. Clone or download the project files
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the API

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Base URL
```
http://localhost:3000
```

### 1. Create User - POST /users

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "age": 30
}
```

**Success Response (201 Created):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "uuid-here",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 30,
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Validation failed",
  "details": [
    "Name is required and must be a non-empty string",
    "Email format is invalid"
  ]
}
```

### 2. Get All Users - GET /users

**Success Response (200 OK):**
```json
{
  "count": 2,
  "users": [
    {
      "id": "uuid-1",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "age": 30,
      "createdAt": "2024-01-01T12:00:00.000Z"
    },
    {
      "id": "uuid-2", 
      "name": "Jane Smith",
      "email": "jane.smith@example.com",
      "age": 25,
      "createdAt": "2024-01-01T12:30:00.000Z"
    }
  ]
}
```

### 3. Get Single User - GET /users/:id

**Success Response (200 OK):**
```json
{
  "user": {
    "id": "uuid-here",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 30,
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "User not found",
  "message": "No user found with ID: invalid-uuid"
}
```

### 4. Update User - PUT /users/:id

**Request Body (all fields optional):**
```json
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "age": 31
}
```

**Success Response (200 OK):**
```json
{
  "message": "User updated successfully",
  "user": {
    "id": "uuid-here",
    "name": "John Updated",
    "email": "john.updated@example.com",
    "age": 31,
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T13:00:00.000Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Validation failed",
  "details": [
    "At least one valid field (name, email, or age) must be provided"
  ]
}
```

### 5. Delete User - DELETE /users/:id

**Success Response (200 OK):**
```json
{
  "message": "User deleted successfully",
  "deletedUser": {
    "id": "uuid-here",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 30,
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
}
```

## Validation Rules

### User Creation (POST /users)
- **name**: Required, non-empty string
- **email**: Required, valid email format
- **age**: Required, number between 0-150

### User Update (PUT /users/:id)
- At least one field must be provided
- **name**: Optional, non-empty string if provided
- **email**: Optional, valid email format if provided
- **age**: Optional, number between 0-150 if provided

## Testing the API

You can test the API using tools like:
- **Postman**
- **cURL**
- **Thunder Client** (VS Code extension)
- **Insomnia**

### Example cURL Commands

**Create a user:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 30
  }'
```

**Get all users:**
```bash
curl -X GET http://localhost:3000/users
```

**Get a specific user:**
```bash
curl -X GET http://localhost:3000/users/UUID-HERE
```

**Update a user:**
```bash
curl -X PUT http://localhost:3000/users/UUID-HERE \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "age": 31
  }'
```

**Delete a user:**
```bash
curl -X DELETE http://localhost:3000/users/UUID-HERE
```

## Project Structure

```
├── server.js          # Main server file
├── routes/
│   └── users.js       # User routes and logic
├── package.json       # Dependencies and scripts
└── README.md         # This file
```

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **UUID** - Unique identifier generation
- **CORS** - Cross-origin resource sharing

## Notes

- Data is stored in-memory and will be lost when the server restarts
- Each user gets a unique UUID as their identifier
- Email addresses are automatically converted to lowercase
- Timestamps are added for creation and updates
- Comprehensive error handling with appropriate HTTP status codes 