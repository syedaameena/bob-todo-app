# API Testing Guide

Quick reference for testing the Todo API endpoints using curl.

## Prerequisites

Make sure the Flask server is running:
```bash
cd todo-app/backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python app.py
```

## API Endpoints

### 1. Health Check

**Request:**
```bash
curl http://localhost:5000/api/health
```

**Response:**
```json
{
  "status": "healthy",
  "message": "Todo API is running successfully"
}
```

---

### 2. GET /api/todos - List All Todos

**Request:**
```bash
curl http://localhost:5000/api/todos
```

**Response (Empty):**
```json
[]
```

**Response (With Data):**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-01-31T13:40:00.000000"
  },
  {
    "id": 2,
    "title": "Learn Flask",
    "description": "Complete Flask tutorial",
    "completed": true,
    "created_at": "2026-01-31T13:35:00.000000"
  }
]
```

---

### 3. POST /api/todos - Create a New Todo

**Request (with description):**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread"
  }'
```

**Request (without description):**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Flask"
  }'
```

**Success Response (201):**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-01-31T13:40:00.000000"
}
```

**Error Response (400 - Missing title):**
```json
{
  "error": "Validation error",
  "message": "Title is required"
}
```

**Error Response (400 - Empty title):**
```json
{
  "error": "Validation error",
  "message": "Title cannot be empty"
}
```

---

### 4. GET /api/todos/<id> - Get a Specific Todo

**Request:**
```bash
curl http://localhost:5000/api/todos/1
```

**Success Response (200):**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-01-31T13:40:00.000000"
}
```

**Error Response (404):**
```json
{
  "error": "Todo not found",
  "message": "No todo found with id 999"
}
```

---

### 5. PUT /api/todos/<id> - Update a Todo

**Request (Update title):**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries and cook dinner"
  }'
```

**Request (Mark as completed):**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true
  }'
```

**Request (Update multiple fields):**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries and cook dinner",
    "description": "Milk, eggs, bread, chicken",
    "completed": true
  }'
```

**Success Response (200):**
```json
{
  "id": 1,
  "title": "Buy groceries and cook dinner",
  "description": "Milk, eggs, bread, chicken",
  "completed": true,
  "created_at": "2026-01-31T13:40:00.000000"
}
```

**Error Response (404):**
```json
{
  "error": "Todo not found",
  "message": "No todo found with id 999"
}
```

**Error Response (400 - Empty title):**
```json
{
  "error": "Validation error",
  "message": "Title cannot be empty"
}
```

---

### 6. DELETE /api/todos/<id> - Delete a Todo

**Request:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

**Success Response (200):**
```json
{
  "message": "Todo deleted successfully",
  "id": 1
}
```

**Error Response (404):**
```json
{
  "error": "Todo not found",
  "message": "No todo found with id 999"
}
```

---

## Complete Testing Workflow

Here's a complete workflow to test all endpoints:

```bash
# 1. Check API health
curl http://localhost:5000/api/health

# 2. Create first todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'

# 3. Create second todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Flask", "description": "Complete Flask tutorial"}'

# 4. Create third todo (no description)
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Exercise"}'

# 5. Get all todos
curl http://localhost:5000/api/todos

# 6. Get specific todo
curl http://localhost:5000/api/todos/1

# 7. Update todo (mark as completed)
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# 8. Update todo (change title)
curl -X PUT http://localhost:5000/api/todos/2 \
  -H "Content-Type: application/json" \
  -d '{"title": "Master Flask", "description": "Complete advanced Flask tutorial"}'

# 9. Get all todos again (see updates)
curl http://localhost:5000/api/todos

# 10. Delete a todo
curl -X DELETE http://localhost:5000/api/todos/3

# 11. Verify deletion
curl http://localhost:5000/api/todos
```

---

## Testing with Postman

If you prefer using Postman:

1. **Import Collection**: Create a new collection called "Todo API"

2. **Set Base URL**: Use `http://localhost:5000/api` as the base URL

3. **Create Requests**:
   - GET Health Check: `{{base_url}}/health`
   - GET All Todos: `{{base_url}}/todos`
   - POST Create Todo: `{{base_url}}/todos` with JSON body
   - GET Single Todo: `{{base_url}}/todos/1`
   - PUT Update Todo: `{{base_url}}/todos/1` with JSON body
   - DELETE Todo: `{{base_url}}/todos/1`

4. **Set Headers**: Add `Content-Type: application/json` for POST and PUT requests

---

## Error Scenarios to Test

### 1. Missing Title
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 2. Empty Title
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": ""}'
```

### 3. Non-existent Todo
```bash
curl http://localhost:5000/api/todos/999
```

### 4. Invalid Endpoint
```bash
curl http://localhost:5000/api/invalid
```

### 5. Wrong HTTP Method
```bash
curl -X POST http://localhost:5000/api/todos/1
```

---

## Response Status Codes

| Code | Meaning | When |
|------|---------|------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Validation error, missing data |
| 404 | Not Found | Todo or endpoint not found |
| 405 | Method Not Allowed | Wrong HTTP method |
| 500 | Internal Server Error | Server error |

---

## Tips

1. **Pretty Print JSON**: Add `| python -m json.tool` to curl commands:
   ```bash
   curl http://localhost:5000/api/todos | python -m json.tool
   ```

2. **Save Response**: Use `-o` flag:
   ```bash
   curl http://localhost:5000/api/todos -o todos.json
   ```

3. **Verbose Output**: Use `-v` flag to see headers:
   ```bash
   curl -v http://localhost:5000/api/todos
   ```

4. **Silent Mode**: Use `-s` flag to hide progress:
   ```bash
   curl -s http://localhost:5000/api/todos
   ```

---

## Next Steps

After testing the API:
1. ✅ Verify all endpoints work correctly
2. ✅ Test error handling
3. ✅ Check database persistence (restart server and verify data)
4. 🔄 Build the frontend to consume this API
5. 🔄 Deploy to production