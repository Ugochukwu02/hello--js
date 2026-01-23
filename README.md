# Week 2 Node.js Express API

A complete Express.js API application with routing, middleware, error handling, and static HTML interface.

## Features Implemented ✅

### 1. API Endpoints
- **GET /** - Returns welcome message "My Week 2 API!" as JSON
- **POST /user** - Accepts {name, email}, responds with "Hello, [name]!" message
- **GET /user/:id** - Returns user profile message for the given ID

### 2. Middleware
- **JSON Parsing** - `express.json()` for parsing request bodies
- **Static File Serving** - Serves `public/` directory files at root
- **Custom Request Logging** - Logs all requests with timestamp, HTTP method, and path

### 3. Error Handling
- **400 Bad Request** - Returns when required fields (name/email) are missing in POST /user
- **Global Error Handler** - Catches and handles server errors with 500 status

### 4. Configuration
- **.env File** - PORT=3000 environment variable (properly ignored in .gitignore)
- **dotenv Package** - Loads environment variables at startup

### 5. Static HTML Interface
- Interactive webpage at `/` with styled forms
- Built-in testing interface for POST /user and GET /user/:id
- Real-time JSON response display
- Responsive design with gradient background

### 6. Version Control
- Git initialized and configured
- Proper .gitignore (excludes node_modules, .env, .DS_Store, *.log)
- All code committed and pushed to GitHub
- node_modules removed from repository

## Installation

```bash
npm install
```

## Running the Application

```bash
npm start
```

The server will start on `http://localhost:3000` (PORT from .env)

## API Testing

### Using Browser
Navigate to `http://localhost:3000/` for the interactive testing interface

### Using Curl
```bash
# GET /user/:id
curl http://localhost:3000/user/123

# POST /user with valid data
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# POST /user with missing email (returns 400)
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe"}'
```

### Using Postman
1. Create new POST request to `http://localhost:3000/user`
2. Set Content-Type to application/json
3. Add body: `{"name":"Test User","email":"test@example.com"}`
4. Send and view response

## Project Structure

```
├── server.js              # Main Express application
├── package.json           # Dependencies and scripts
├── .env                  # Environment variables (PORT=3000)
├── .gitignore            # Git ignore patterns
├── public/
│   └── index.html        # Static HTML with interactive forms
└── README.md             # This file
```

## Sample Responses

### GET /user/123
```json
{"message":"User 123 profile"}
```

### POST /user (success)
```json
{"message":"Hello, John!","email":"john@example.com"}
```

### POST /user (error - missing email)
```json
{"error":"Missing required fields: name and email"}
```

## Logging Example

```
[2024-01-23T12:34:56.789Z] GET /
[2024-01-23T12:34:57.123Z] POST /user
[2024-01-23T12:34:58.456Z] GET /user/42
```

## Requirements Met ✅

- ✅ Express.js server with 3 main routes
- ✅ JSON parsing middleware
- ✅ Custom request logging middleware
- ✅ Error handling with 400 status for missing data
- ✅ Environment variable configuration (.env)
- ✅ Static HTML page with testing interface
- ✅ Git initialization and version control
- ✅ Clean repository (node_modules excluded)
- ✅ All code committed and pushed to GitHub
