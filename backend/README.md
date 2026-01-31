# Todo App - Flask Backend

A RESTful API backend for a todo application built with Flask and SQLite.

## Features

- ✅ RESTful API with CRUD operations
- ✅ SQLite database with SQLAlchemy ORM
- ✅ CORS enabled for frontend integration
- ✅ Todo model with title, description, completed status, and timestamp
- ✅ Comprehensive error handling
- ✅ Input validation

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

## Installation

1. **Navigate to the backend directory:**
   ```bash
   cd todo-app/backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   
   On macOS/Linux:
   ```bash
   source venv/bin/activate
   ```
   
   On Windows:
   ```bash
   venv\Scripts\activate
   ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

1. **Start the Flask server:**
   ```bash
   python app.py
   ```

2. **The API will be available at:**
   ```
   http://localhost:5000
   ```

3. **Test the health check endpoint:**
   ```bash
   curl http://localhost:5000/api/health
   ```

## API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/health` | Health check | None |
| GET | `/todos` | Get all todos | None |
| GET | `/todos/<id>` | Get single todo | None |
| POST | `/todos` | Create new todo | `{"title": "string", "description": "string"}` |
| PUT | `/todos/<id>` | Update todo | `{"title": "string", "description": "string", "completed": boolean}` |
| DELETE | `/todos/<id>` | Delete todo | None |

## API Examples

### 1. Get All Todos
```bash
curl http://localhost:5000/api/todos
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-01-31T13:40:00.000000"
  }
]
```

### 2. Create a New Todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-01-31T13:40:00.000000"
}
```

### 3. Update a Todo
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": true,
  "created_at": "2026-01-31T13:40:00.000000"
}
```

### 4. Delete a Todo
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

**Response:**
```json
{
  "message": "Todo deleted successfully",
  "id": 1
}
```

## Database Schema

### Todo Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY | Auto-incrementing ID |
| title | VARCHAR(200) | NOT NULL | Todo title |
| description | TEXT | NULLABLE | Detailed description |
| completed | BOOLEAN | DEFAULT FALSE | Completion status |
| created_at | DATETIME | DEFAULT NOW | Creation timestamp |

## Project Structure

```
backend/
├── app.py              # Main Flask application
├── models.py           # SQLAlchemy Todo model
├── database.py         # Database initialization
├── requirements.txt    # Python dependencies
├── README.md          # This file
└── todos.db           # SQLite database (auto-generated)
```

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

**Error Response Format:**
```json
{
  "error": "Error message description"
}
```

## Development

### Running in Debug Mode

The application runs in debug mode by default when using `python app.py`. This enables:
- Auto-reload on code changes
- Detailed error messages
- Interactive debugger

### Database Management

The SQLite database (`todos.db`) is automatically created when you first run the application.

To reset the database:
```bash
rm todos.db
python app.py  # Database will be recreated
```

## Testing with curl

### Create multiple todos:
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Flask", "description": "Complete Flask tutorial"}'

curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Build API", "description": "Create RESTful API"}'
```

### Get all todos:
```bash
curl http://localhost:5000/api/todos
```

### Mark a todo as completed:
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

## Notes

- The import errors shown in VSCode are expected until you install the dependencies in your virtual environment
- The database file (`todos.db`) will be created automatically in the backend directory
- CORS is enabled for all origins (`*`) - restrict this in production
- Change the `SECRET_KEY` in `app.py` for production use

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, modify the port in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Change to 5001 or any available port
```

### Module Not Found Errors
Make sure you've activated the virtual environment and installed dependencies:
```bash
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

## Next Steps

After setting up the backend:
1. Test all API endpoints
2. Set up the frontend application
3. Connect frontend to this backend API
4. Deploy to production (consider using Gunicorn + Nginx)