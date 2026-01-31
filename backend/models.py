from database import db
from datetime import datetime

class Todo(db.Model):
    """
    Todo model for storing todo items.
    
    Attributes:
        id: Primary key, auto-incrementing integer
        title: Todo title (required)
        description: Detailed description of the todo (optional)
        completed: Boolean flag indicating completion status
        created_at: Timestamp when the todo was created
    """
    __tablename__ = 'todos'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=True)
    completed = db.Column(db.Boolean, default=False, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    
    def __repr__(self):
        """String representation of Todo object"""
        return f'<Todo {self.id}: {self.title}>'
    
    def to_dict(self):
        """
        Convert Todo object to dictionary for JSON serialization.
        
        Returns:
            dict: Dictionary representation of the todo
        """
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'completed': self.completed,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

# Made with Bob
