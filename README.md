# Task Manager API

A simple yet powerful RESTful API for managing tasks, built with Express.js. This is an assignment for the Airtribe Backend Engineering Learners program.

## Overview

The Task Manager API provides a complete REST API implementation for performing CRUD (Create, Read, Update, Delete) operations on tasks. Each task contains a title, description, and completion status.

## Features

- ✅ **Create Tasks** - Add new tasks to the system
- ✅ **Read Tasks** - Retrieve all tasks or a specific task by ID
- ✅ **Update Tasks** - Modify existing task details
- ✅ **Delete Tasks** - Remove tasks from the system
- ✅ **Input Validation** - Automatic validation of task data
- ✅ **Error Handling** - Comprehensive error responses with proper HTTP status codes
- ✅ **Testing Ready** - Includes test framework setup for API validation

## Technology Stack

- **Runtime**: Node.js (v18.0.0 or higher)
- **Framework**: Express.js v4.18.2
- **Development**: Nodemon v3.1.14 (for auto-reload)
- **Testing**: Tap v18.6.1, Supertest v6.3.4
- **Language**: JavaScript

## Installation

### Prerequisites

- Node.js v18.0.0 or higher
- npm (Node Package Manager)

### Setup

1. Clone the repository:
```bash
git clone https://github.com/airtribe-projects/task-manager-api-AmarnathCKR.git
cd task-manager-api-AmarnathCKR
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode
Start the server with auto-reload enabled:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

### Production Mode
Run the server directly:
```bash
node app.js
```

## API Endpoints

### Get All Tasks
```http
GET /tasks
```
Returns an array of all tasks.

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "Set up environment",
    "description": "Install Node.js, npm, and git",
    "completed": true
  }
]
```

### Get a Specific Task
```http
GET /tasks/:id
```
Returns a single task by ID.

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Set up environment",
  "description": "Install Node.js, npm, and git",
  "completed": true
}
```

**Error Responses:**
- `400 Bad Request` - Invalid task ID format
- `404 Not Found` - Task with given ID doesn't exist

### Create a New Task
```http
POST /tasks
```
Creates a new task with the provided data.

**Request Body:**
```json
{
  "title": "Learn Express",
  "description": "Master Express.js framework",
  "completed": false
}
```

**Response (201 Created):**
```json
{
  "id": 2,
  "title": "Learn Express",
  "description": "Master Express.js framework",
  "completed": false
}
```

**Error Responses:**
- `400 Bad Request` - Invalid or missing task data

### Update a Task
```http
PUT /tasks/:id
```
Updates an existing task with new data.

**Request Body:**
```json
{
  "title": "Learn Express",
  "description": "Master Express.js framework",
  "completed": true
}
```

**Response (200 OK):**
```json
{
  "id": 2,
  "title": "Learn Express",
  "description": "Master Express.js framework",
  "completed": true
}
```

**Error Responses:**
- `400 Bad Request` - Invalid task ID or task data
- `404 Not Found` - Task with given ID doesn't exist

### Delete a Task
```http
DELETE /tasks/:id
```
Removes a task from the system.

**Response (200 OK):**
```json
{
  "message": "Task deleted successfully"
}
```

**Error Responses:**
- `400 Bad Request` - Invalid task ID format
- `404 Not Found` - Task with given ID doesn't exist

## Task Validation

All tasks must meet the following validation criteria:
- **title**: String, non-empty (after trimming whitespace)
- **description**: String, non-empty (after trimming whitespace)
- **completed**: Boolean value

## Testing

Run the test suite:
```bash
npm test
```

The project uses:
- **Tap** - Testing framework for running test files
- **Supertest** - HTTP assertion library for testing Express endpoints

Test files are located in the `test/` directory.

## Project Structure

```
task-manager-api-AmarnathCKR/
├── app.js                 # Main application file with all API routes
├── package.json           # Project dependencies and scripts
├── package-lock.json      # Locked dependency versions
├── task.json              # Sample task data for reference
├── .gitignore            # Git ignore configuration
├── test/                 # Test files directory
└── README.md             # This file
```

## Key Implementation Details

### Task ID Generation
- Task IDs are automatically generated as incrementing numbers
- The next ID is calculated as: `max(current_id) + 1`
- First task starts with ID 1

### Data Storage
- Tasks are stored in memory using a JavaScript array
- Data is not persisted to disk (resets on server restart)

### Error Handling
- All endpoints return appropriate HTTP status codes
- Invalid task IDs return 400 (Bad Request)
- Missing tasks return 404 (Not Found)
- Invalid task data returns 400 (Bad Request)

## Development Notes

- The application includes middleware for parsing JSON and URL-encoded request bodies
- Auto-reload on file changes is enabled via Nodemon in development mode
- The app module is exported for testing purposes

## License

ISC

## Author

Airtribe

---

**Created**: May 2026  
**Version**: 1.0.0  
**Node.js Required**: >= 18.0.0
