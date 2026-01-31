# 🚀 Quick Start Guide

Get your Todo App running in 5 minutes!

## Step 1: Start the Backend (2 minutes)

Open a terminal and run:

```bash
# Navigate to backend directory
cd "Lab 1/todo-app/backend"

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python app.py
```

✅ You should see:
```
Starting Flask Todo API Server
API Base URL: http://localhost:5000/api
```

**Keep this terminal open!**

## Step 2: Start the Frontend (1 minute)

Open a **NEW** terminal and run:

```bash
# Navigate to frontend directory
cd "Lab 1/todo-app/frontend"

# Start HTTP server
python -m http.server 8000
```

## Step 3: Open in Browser

Open your browser and go to:
```
http://localhost:8000
```

## Step 4: Test It Out!

1. **Add a todo**: Type "Buy groceries" and click "Add Todo"
2. **Complete it**: Click the checkbox
3. **Delete it**: Click the "🗑️ Delete" button

## 🎉 That's it!

Your todo app is now running!

---

## Troubleshooting

### Backend won't start?

**Error**: `ModuleNotFoundError: No module named 'flask'`

**Fix**: Make sure you activated the virtual environment:
```bash
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate     # Windows
```

### Frontend shows connection error?

**Fix**: Make sure the backend is running on port 5000. Check the first terminal.

### Port already in use?

**Fix**: Change the port in one of these commands:
```bash
# Backend - edit app.py, change port to 5001
# Frontend - use different port:
python -m http.server 8001
```

---

## What's Next?

- Read the full [README.md](README.md) for detailed documentation
- Check [backend/API_TESTING.md](backend/API_TESTING.md) for API examples
- Explore [frontend/README.md](frontend/README.md) for customization options

## Keyboard Shortcuts

- **Ctrl/Cmd + K**: Focus on input field
- **Enter**: Submit todo
- **Ctrl + Enter**: Submit from description field

---

**Need help?** Check the main README.md or the troubleshooting sections in the documentation.