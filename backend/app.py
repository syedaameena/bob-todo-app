from flask import Flask, request, jsonify
from flask_cors import CORS
from database import db, init_db
from models import Todo
from datetime import datetime

# Initialize Flask app
app = Flask(__name__)

# Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///todos.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'your-secret-key-change-in-production'

# Enable CORS for all routes
CORS(app, resources={
    r"/api/*": {
        "origins": "*",
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})

# Initialize database
init_db(app)


# ============================================
# API Routes
# ============================================

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint to verify API is running"""
    return jsonify({
        'status': 'healthy',
        'message': 'Todo API is running successfully'
    }), 200


@app.route('/api/todos', methods=['GET'])
def get_todos():
    """
    GET /api/todos - List all todos
    
    Returns:
        JSON array of all todos ordered by creation date (newest first)
    
    Response Format:
        [
            {
                "id": 1,
                "title": "Todo title",
                "description": "Todo description",
                "completed": false,
                "created_at": "2026-01-31T13:40:00.000000"
            }
        ]
    """
    try:
        todos = Todo.query.order_by(Todo.created_at.desc()).all()
        return jsonify([todo.to_dict() for todo in todos]), 200
    except Exception as e:
        return jsonify({
            'error': 'Failed to fetch todos',
            'message': str(e)
        }), 500


@app.route('/api/todos/<int:todo_id>', methods=['GET'])
def get_todo(todo_id):
    """
    GET /api/todos/<id> - Get a single todo by ID
    
    Args:
        todo_id: The ID of the todo to retrieve
    
    Returns:
        JSON object of the todo or 404 if not found
    """
    try:
        todo = Todo.query.get(todo_id)
        if not todo:
            return jsonify({
                'error': 'Todo not found',
                'message': f'No todo found with id {todo_id}'
            }), 404
        return jsonify(todo.to_dict()), 200
    except Exception as e:
        return jsonify({
            'error': 'Failed to fetch todo',
            'message': str(e)
        }), 500


@app.route('/api/todos', methods=['POST'])
def create_todo():
    """
    POST /api/todos - Create a new todo
    
    Expected JSON body:
        {
            "title": "Todo title (required)",
            "description": "Todo description (optional)"
        }
    
    Returns:
        JSON object of the created todo with 201 status
    
    Error Responses:
        400 - Bad request (missing or invalid data)
        500 - Server error
    """
    try:
        data = request.get_json()
        
        # Validate request body exists
        if not data:
            return jsonify({
                'error': 'Bad request',
                'message': 'Request body is required'
            }), 400
        
        # Validate required fields
        if 'title' not in data:
            return jsonify({
                'error': 'Validation error',
                'message': 'Title is required'
            }), 400
        
        if not data['title'].strip():
            return jsonify({
                'error': 'Validation error',
                'message': 'Title cannot be empty'
            }), 400
        
        # Create new todo
        new_todo = Todo(
            title=data['title'].strip(),
            description=data.get('description', '').strip() if data.get('description') else None
        )
        
        db.session.add(new_todo)
        db.session.commit()
        
        return jsonify(new_todo.to_dict()), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'error': 'Failed to create todo',
            'message': str(e)
        }), 500


@app.route('/api/todos/<int:todo_id>', methods=['PUT'])
def update_todo(todo_id):
    """
    PUT /api/todos/<id> - Update an existing todo
    
    Args:
        todo_id: The ID of the todo to update
    
    Expected JSON body (all fields optional):
        {
            "title": "Updated title",
            "description": "Updated description",
            "completed": true/false
        }
    
    Returns:
        JSON object of the updated todo
    
    Error Responses:
        400 - Bad request (invalid data)
        404 - Todo not found
        500 - Server error
    """
    try:
        # Find the todo
        todo = Todo.query.get(todo_id)
        if not todo:
            return jsonify({
                'error': 'Todo not found',
                'message': f'No todo found with id {todo_id}'
            }), 404
        
        # Get request data
        data = request.get_json()
        if not data:
            return jsonify({
                'error': 'Bad request',
                'message': 'Request body is required'
            }), 400
        
        # Update title if provided
        if 'title' in data:
            if not data['title'].strip():
                return jsonify({
                    'error': 'Validation error',
                    'message': 'Title cannot be empty'
                }), 400
            todo.title = data['title'].strip()
        
        # Update description if provided
        if 'description' in data:
            todo.description = data['description'].strip() if data['description'] else None
        
        # Update completed status if provided
        if 'completed' in data:
            todo.completed = bool(data['completed'])
        
        db.session.commit()
        
        return jsonify(todo.to_dict()), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'error': 'Failed to update todo',
            'message': str(e)
        }), 500


@app.route('/api/todos/<int:todo_id>', methods=['DELETE'])
def delete_todo(todo_id):
    """
    DELETE /api/todos/<id> - Delete a todo
    
    Args:
        todo_id: The ID of the todo to delete
    
    Returns:
        Success message with deleted todo ID
    
    Error Responses:
        404 - Todo not found
        500 - Server error
    """
    try:
        # Find the todo
        todo = Todo.query.get(todo_id)
        if not todo:
            return jsonify({
                'error': 'Todo not found',
                'message': f'No todo found with id {todo_id}'
            }), 404
        
        # Delete the todo
        db.session.delete(todo)
        db.session.commit()
        
        return jsonify({
            'message': 'Todo deleted successfully',
            'id': todo_id
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'error': 'Failed to delete todo',
            'message': str(e)
        }), 500


# ============================================
# Error Handlers
# ============================================

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors for undefined routes"""
    return jsonify({
        'error': 'Not found',
        'message': 'The requested endpoint does not exist'
    }), 404


@app.errorhandler(405)
def method_not_allowed(error):
    """Handle 405 errors for wrong HTTP methods"""
    return jsonify({
        'error': 'Method not allowed',
        'message': 'The HTTP method is not allowed for this endpoint'
    }), 405


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 internal server errors"""
    db.session.rollback()
    return jsonify({
        'error': 'Internal server error',
        'message': 'An unexpected error occurred'
    }), 500


# ============================================
# Run Application
# ============================================

if __name__ == '__main__':
    print("=" * 50)
    print("Starting Flask Todo API Server")
    print("=" * 50)
    print(f"API Base URL: http://localhost:8000/api")
    print(f"Health Check: http://localhost:8000/api/health")
    print(f"Todos Endpoint: http://localhost:8000/api/todos")
    print("=" * 50)
    print("\nAvailable Endpoints:")
    print("  GET    /api/todos       - List all todos")
    print("  POST   /api/todos       - Create a new todo")
    print("  GET    /api/todos/<id>  - Get a specific todo")
    print("  PUT    /api/todos/<id>  - Update a todo")
    print("  DELETE /api/todos/<id>  - Delete a todo")
    print("=" * 50)
    print("\nPress CTRL+C to stop the server\n")
    
    app.run(debug=True, host='0.0.0.0', port=8000)

# Made with Bob
