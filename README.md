# 📝 Todo Application

A full-stack todo application with a Python Flask backend and vanilla JavaScript frontend.

![Status](https://img.shields.io/badge/status-active-success.svg)
![Python](https://img.shields.io/badge/python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/flask-3.0.0-green.svg)

## 🎯 Overview

This is a complete CRUD (Create, Read, Update, Delete) todo application featuring:
- **Backend**: RESTful API built with Flask and SQLite
- **Frontend**: Modern, responsive UI with vanilla JavaScript
- **Database**: SQLite for data persistence
- **Features**: Add, complete, and delete todos with real-time updates

## ✨ Features

### Backend
- ✅ RESTful API with 5 endpoints
- ✅ SQLite database with SQLAlchemy ORM
- ✅ CORS enabled for frontend integration
- ✅ Comprehensive error handling
- ✅ Input validation
- ✅ JSON responses

### Frontend
- ✅ Clean, modern UI with gradient design
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Real-time statistics dashboard
- ✅ Loading states and error handling
- ✅ Keyboard shortcuts
- ✅ XSS protection
- ✅ Smooth animations

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── app.py              # Flask application (318 lines)
│   ├── models.py           # SQLAlchemy models (41 lines)
│   ├── database.py         # Database initialization (15 lines)
│   ├── requirements.txt    # Python dependencies
│   ├── README.md          # Backend documentation
│   ├── API_TESTING.md     # API testing guide
│   └── instance/
│       └── todos.db       # SQLite database (auto-generated)
├── frontend/
│   ├── index.html         # HTML structure (84 lines)
│   ├── styles.css         # CSS styling (476 lines)
│   ├── app.js             # JavaScript logic (390 lines)
│   └── README.md          # Frontend documentation
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- Modern web browser
- Terminal/Command Prompt

### Installation & Setup

#### 1. Clone or Navigate to Project
```bash
cd "Lab 1/todo-app"
```

#### 2. Set Up Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
```

The backend will start on `http://localhost:5000`

#### 3. Set Up Frontend

Open a new terminal window:

```bash
# Navigate to frontend directory
cd "Lab 1/todo-app/frontend"

# Option 1: Open directly in browser
open index.html  # macOS
start index.html  # Windows

# Option 2: Use Python HTTP server (recommended)
python -m http.server 8000
# Then open: http://localhost:8000
```

## 📖 Usage

### Adding a Todo
1. Enter a title in the input field
2. Optionally add a description
3. Click "Add Todo" or press Enter

### Completing a Todo
- Click the checkbox next to any todo to mark it as complete

### Deleting a Todo
- Click the "🗑️ Delete" button and confirm

### Keyboard Shortcuts
- **Ctrl/Cmd + K**: Focus on input field
- **Ctrl + Enter**: Submit form (in description field)

## 🔌 API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/health` | Health check | None |
| GET | `/todos` | Get all todos | None |
| GET | `/todos/<id>` | Get single todo | None |
| POST | `/todos` | Create todo | `{"title": "string", "description": "string"}` |
| PUT | `/todos/<id>` | Update todo | `{"title": "string", "description": "string", "completed": boolean}` |
| DELETE | `/todos/<id>` | Delete todo | None |

### Example API Calls

**Create a todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

**Get all todos:**
```bash
curl http://localhost:5000/api/todos
```

**Update a todo:**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## 🗄️ Database Schema

### Todo Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY | Auto-incrementing ID |
| title | VARCHAR(200) | NOT NULL | Todo title |
| description | TEXT | NULLABLE | Detailed description |
| completed | BOOLEAN | DEFAULT FALSE | Completion status |
| created_at | DATETIME | DEFAULT NOW | Creation timestamp |

## 🎨 Screenshots

### Desktop View
- Clean, modern interface with gradient background
- Statistics dashboard showing total, active, and completed todos
- Responsive todo cards with checkboxes and delete buttons

### Mobile View
- Fully responsive design
- Touch-friendly buttons
- Optimized layout for small screens

## 🛠️ Technology Stack

### Backend
- **Flask 3.0.0**: Web framework
- **Flask-SQLAlchemy 3.1.1**: ORM for database operations
- **Flask-CORS 4.0.0**: Cross-Origin Resource Sharing
- **SQLite**: Embedded database

### Frontend
- **HTML5**: Structure
- **CSS3**: Styling with modern features (Grid, Flexbox, CSS Variables)
- **Vanilla JavaScript (ES6+)**: Logic and API interactions
- **Fetch API**: HTTP requests

## 📊 Statistics

- **Total Lines of Code**: ~1,500+
- **Backend**: 374 lines (Python)
- **Frontend**: 950 lines (HTML/CSS/JS)
- **Documentation**: 900+ lines (Markdown)

## 🧪 Testing

### Backend Testing

```bash
cd backend

# Test health endpoint
curl http://localhost:5000/api/health

# Run complete test workflow
# See backend/API_TESTING.md for detailed examples
```

### Frontend Testing

1. Open browser console (F12)
2. Check for JavaScript errors
3. Test all CRUD operations
4. Verify responsive design on different screen sizes

## 🐛 Troubleshooting

### Backend Issues

**Problem**: Module not found errors
```bash
# Solution: Activate virtual environment and reinstall
source venv/bin/activate
pip install -r requirements.txt
```

**Problem**: Port 5000 already in use
```python
# Solution: Change port in app.py
app.run(debug=True, host='0.0.0.0', port=5001)
```

### Frontend Issues

**Problem**: Cannot connect to backend
- Ensure Flask server is running on port 5000
- Check CORS is enabled in Flask app
- Verify API_BASE_URL in app.js

**Problem**: Todos not displaying
- Open browser console for errors
- Check network tab for failed requests
- Verify backend is returning data

## 📚 Documentation

Detailed documentation available in:
- `backend/README.md` - Backend setup and API documentation
- `backend/API_TESTING.md` - Complete API testing guide
- `frontend/README.md` - Frontend features and customization

## 🔒 Security

- **Input Validation**: All inputs validated on backend
- **XSS Protection**: HTML escaping on frontend
- **SQL Injection**: Protected by SQLAlchemy ORM
- **CORS**: Configured for development (restrict in production)

## 🚀 Deployment

### Backend Deployment

For production, use a WSGI server like Gunicorn:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend Deployment

Deploy static files to:
- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront

Update `API_BASE_URL` in `app.js` to your production backend URL.

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] Todo categories/tags
- [ ] Due dates and reminders
- [ ] Search and filter functionality
- [ ] Dark mode theme
- [ ] Drag-and-drop reordering
- [ ] Export/import todos
- [ ] Progressive Web App (PWA)
- [ ] Real-time collaboration
- [ ] Email notifications

## 📝 License

This project is created for educational purposes and is free to use and modify.

## 👨‍💻 Development

### Adding New Features

1. **Backend**: Add endpoint in `app.py`, update model if needed
2. **Frontend**: Add UI in `index.html`, style in `styles.css`, logic in `app.js`
3. **Test**: Verify functionality works end-to-end
4. **Document**: Update relevant README files

### Code Style

- **Python**: Follow PEP 8 guidelines
- **JavaScript**: Use ES6+ features, consistent naming
- **CSS**: Use CSS variables, mobile-first approach

## 🤝 Contributing

Contributions are welcome! Please:
1. Test changes thoroughly
2. Update documentation
3. Follow existing code style
4. Ensure responsive design works

## 📞 Support

For issues or questions:
1. Check the troubleshooting sections
2. Review the documentation
3. Check browser console for errors
4. Verify backend logs

## 🎉 Acknowledgments

Built with:
- Flask framework
- Modern web standards
- Best practices for REST APIs
- Responsive design principles

---

**Happy Todo-ing! 📝✨**