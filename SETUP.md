# Week 2 Node Express - Setup Instructions

## Project Initialization Complete! ✅

Your Express.js application has been created with all required features:

### ✅ Features Implemented:

1. **Express Routes**
   - `GET /` - Returns "My Week 2 API!"
   - `POST /user` - Accepts {name, email}, responds "Hello, [name]!"
   - `GET /user/:id` - Returns "User [id] profile"

2. **Middleware**
   - JSON parsing with `express.json()`
   - Custom logging middleware (logs timestamp, method, path for all requests)
   - Static file serving from `public/` directory

3. **Error Handling**
   - Returns 400 status code for missing required fields (name/email)
   - Error response format: `{ error: "Missing required fields: name and email" }`
   - Global error handling middleware

4. **Configuration**
   - `.env` file with `PORT=3000`
   - Uses `dotenv` to load environment variables

5. **Static HTML Page**
   - Interactive HTML page at `/` with styled interface
   - Built-in forms to test POST /user and GET /user/:id endpoints
   - Real-time response display

### 📝 To Push to GitHub (week2-node-express):

Follow these steps to set up the new GitHub repository:

```bash
# 1. Create a new repository on GitHub named 'week2-node-express'
#    (go to https://github.com/new)

# 2. Change the remote URL to your new repository:
git remote set-url origin https://github.com/YOUR-USERNAME/week2-node-express.git

# 3. Push the code:
git push -u origin main

# OR if you want to keep the current remote and create a new remote:
# git remote add week2 https://github.com/YOUR-USERNAME/week2-node-express.git
# git push -u week2 main
```

### 🧪 Testing the API:

#### Using curl:
```bash
# GET /
curl http://localhost:3000/

# POST /user
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# GET /user/:id
curl http://localhost:3000/user/123
```

#### Using Postman:
1. Open Postman
2. Create new requests for:
   - GET http://localhost:3000/
   - POST http://localhost:3000/user (with JSON body)
   - GET http://localhost:3000/user/123

#### Using Browser:
1. Run: `npm start`
2. Visit: http://localhost:3000/
3. Use the interactive forms on the page

### 📁 Project Structure:
```
myprojects/
├── server.js           # Main Express app with all routes
├── package.json        # Dependencies and scripts
├── .env               # Environment variables
├── .gitignore         # Git ignore file
├── public/
│   └── index.html     # Static HTML page with inline JS
├── mathjs.js          # Existing utility
├── calculator.js      # Existing utility
└── README.md
```

### 🚀 Running the Application:

```bash
npm start
# Server runs on http://localhost:3000
```

### ✨ Logging Middleware Output:

When you make requests, you'll see timestamps and request information in console:
```
[2024-01-23T...] GET /
[2024-01-23T...] POST /user
[2024-01-23T...] GET /user/123
```

---

**All requirements completed and tested!** ✅
