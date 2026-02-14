# RESTful API

A simple Node.js REST API for managing user data with CRUD operations (Create, Read, Update, Delete).

## Features

- Get all users
- Get a user by ID
- Create a new user
- Update an existing user
- Delete a user
- Persistent data storage using JSON file

## Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js 5.2.1
- **Development Tool:** Nodemon
- **Data Storage:** JSON file (MOCK_DATA.json)

## Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd RESTfulAPI
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Start the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on **http://localhost:5004**

## API Endpoints

All endpoints are prefixed with `/api`

### 1. Get All Users
- **Method:** `GET`
- **Endpoint:** `/api/users`
- **Description:** Retrieve all users
- **Response:** Array of user objects

**Example:**
```bash
curl http://localhost:5004/api/users
```

### 2. Get User by ID
- **Method:** `GET`
- **Endpoint:** `/api/users/:id`
- **Description:** Retrieve a specific user by ID
- **Parameters:** `id` (required) - User ID
- **Response:** User object or 404 error if not found

**Example:**
```bash
curl http://localhost:5004/api/users/1
```

### 3. Create a New User
- **Method:** `POST`
- **Endpoint:** `/api/users`
- **Description:** Create a new user
- **Body:** JSON object with user data
- **Response:** 201 status with newly created user object

**Example:**
```bash
curl -X POST http://localhost:5004/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'
```

### 4. Update a User
- **Method:** `PUT`
- **Endpoint:** `/api/users/:id`
- **Description:** Update an existing user
- **Parameters:** `id` (required) - User ID
- **Body:** JSON object with fields to update
- **Response:** Updated user object or 404 error if not found

**Example:**
```bash
curl -X PUT http://localhost:5004/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe"}'
```

### 5. Delete a User
- **Method:** `DELETE`
- **Endpoint:** `/api/users/:id`
- **Description:** Delete a user by ID
- **Parameters:** `id` (required) - User ID
- **Response:** Deleted user object or 404 error if not found

**Example:**
```bash
curl -X DELETE http://localhost:5004/api/users/1
```

## Project Structure

```
RESTfulAPI/
├── index.js           # Main server file
├── routes/
│   └── api.js        # API routes and endpoints
├── MOCK_DATA.json    # User data storage
├── package.json      # Project dependencies and scripts
└── README.md         # Project documentation
```

## File Descriptions

- **index.js:** Initializes Express app, sets up middleware, and starts the server
- **routes/api.js:** Defines all API endpoints and business logic
- **MOCK_DATA.json:** JSON file storing user data (updated when users are added, updated, or deleted)

## Error Handling

- **404 Not Found:** Returned when a user ID doesn't exist
- **500 Internal Server Error:** Returned when file operations fail

## Response Format

All API responses are in JSON format.

**Success Response:**
```json
{
  "status": "Success",
  "user": {
    "id": 1,
    "name": "User Name",
    "email": "user@example.com"
  }
}
```

**Error Response:**
```json
{
  "message": "User not found"
}
```

## Dependencies

```json
{
  "express": "^5.2.1"
}
```

### Dev Dependencies

```json
{
  "nodemon": "^3.1.11"
}
```

## License

ISC

## Notes

- Data is persisted in the `MOCK_DATA.json` file
- User IDs are auto-incremented based on the highest existing ID
- All endpoints require proper JSON content-type headers for POST and PUT requests
