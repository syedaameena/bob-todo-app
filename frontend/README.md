# Todo App - Frontend

A modern, responsive frontend for the Todo application built with vanilla JavaScript, HTML5, and CSS3.

## Features

✅ **Clean, Modern UI** - Beautiful gradient background with card-based design
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
✅ **Real-time Updates** - Instant feedback for all CRUD operations
✅ **Statistics Dashboard** - Track total, active, and completed todos
✅ **Loading States** - Visual feedback during API calls
✅ **Error Handling** - User-friendly error messages
✅ **Keyboard Shortcuts** - Ctrl/Cmd + K to focus input, Ctrl + Enter to submit
✅ **XSS Protection** - HTML escaping for user input
✅ **Smooth Animations** - Fade-in effects for todos

## File Structure

```
frontend/
├── index.html      # Main HTML structure
├── styles.css      # Responsive CSS styling (476 lines)
├── app.js          # JavaScript for API interactions (390 lines)
└── README.md       # This file
```

## Setup Instructions

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Flask backend running on `http://localhost:5000`

### Running the Frontend

#### Option 1: Open Directly in Browser
```bash
cd Lab\ 1/todo-app/frontend
open index.html  # macOS
# or
start index.html  # Windows
# or
xdg-open index.html  # Linux
```

#### Option 2: Use Python HTTP Server (Recommended)
```bash
cd Lab\ 1/todo-app/frontend
python -m http.server 8000
```
Then open: `http://localhost:8000`

#### Option 3: Use Node.js HTTP Server
```bash
cd Lab\ 1/todo-app/frontend
npx http-server -p 8000
```
Then open: `http://localhost:8000`

## Usage Guide

### Adding a Todo

1. Enter a title in the "What needs to be done?" field
2. Optionally add a description
3. Click "Add Todo" or press Enter
4. The todo will appear at the top of the list

### Completing a Todo

- Click the checkbox next to any todo to mark it as complete
- Completed todos will have a strikethrough effect and reduced opacity

### Deleting a Todo

- Click the "🗑️ Delete" button on any todo
- Confirm the deletion in the popup dialog

### Keyboard Shortcuts

- **Ctrl/Cmd + K**: Focus on the title input field
- **Ctrl + Enter**: Submit the form (when in description field)
- **Enter**: Submit the form (when in title field)

## Features Breakdown

### 1. Statistics Dashboard

The stats section shows:
- **Total**: Total number of todos
- **Active**: Number of incomplete todos
- **Completed**: Number of completed todos

### 2. Responsive Design

The app adapts to different screen sizes:
- **Desktop (>768px)**: Full layout with side-by-side stats
- **Tablet (768px)**: Stacked stats, adjusted spacing
- **Mobile (<480px)**: Optimized for small screens

### 3. Loading States

- Spinner animation during API calls
- Prevents multiple simultaneous requests
- Clear visual feedback

### 4. Error Handling

- Connection errors (backend not running)
- API errors (validation, server errors)
- Auto-dismissing error messages (5 seconds)
- User-friendly error descriptions

### 5. Empty State

When no todos exist:
- Friendly empty state message
- Encourages user to add first todo
- Clean, centered design

## API Integration

The frontend connects to the Flask backend at `http://localhost:5000/api`:

| Action | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| Load todos | GET | `/todos` | Fetch all todos on page load |
| Create todo | POST | `/todos` | Add new todo with title and description |
| Update todo | PUT | `/todos/<id>` | Toggle completion status |
| Delete todo | DELETE | `/todos/<id>` | Remove todo with confirmation |

## Customization

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #4f46e5;  /* Main brand color */
    --success-color: #10b981;  /* Success/complete color */
    --danger-color: #ef4444;   /* Delete/error color */
}
```

### Changing API URL

Edit the constant in `app.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### Modifying Layout

The layout uses CSS Grid and Flexbox for responsiveness. Key sections:
- `.container`: Main wrapper (max-width: 800px)
- `.stats-section`: Grid layout for statistics
- `.todo-list`: Flex column for todo items

## Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Performance

- **Lightweight**: No external dependencies
- **Fast**: Vanilla JavaScript for optimal performance
- **Efficient**: Minimal DOM manipulation
- **Optimized**: CSS animations use GPU acceleration

## Security

- **XSS Protection**: All user input is escaped before rendering
- **CORS**: Backend must have CORS enabled
- **No eval()**: No dynamic code execution
- **Safe HTML**: Uses textContent for user data

## Troubleshooting

### Backend Connection Error

**Problem**: "Cannot connect to backend server"

**Solution**:
1. Make sure Flask backend is running: `python app.py`
2. Check backend is on port 5000
3. Verify CORS is enabled in Flask app

### Todos Not Loading

**Problem**: Empty list but backend has data

**Solution**:
1. Open browser console (F12)
2. Check for JavaScript errors
3. Verify API_BASE_URL is correct
4. Check network tab for failed requests

### Styling Issues

**Problem**: CSS not loading properly

**Solution**:
1. Clear browser cache
2. Check file path in index.html
3. Verify styles.css exists in same directory

## Development

### Adding New Features

1. **Add HTML structure** in `index.html`
2. **Style with CSS** in `styles.css`
3. **Add functionality** in `app.js`
4. **Test thoroughly** across browsers

### Code Organization

**app.js** is organized into sections:
- Configuration
- State Management
- DOM Elements
- API Functions
- UI Functions
- Event Listeners
- Initialization

## Future Enhancements

Potential features to add:
- 🔍 Search and filter functionality
- 🏷️ Tags/categories for todos
- 📅 Due dates with calendar picker
- 🎨 Theme switcher (light/dark mode)
- 💾 Local storage backup
- ⌨️ More keyboard shortcuts
- 📱 Progressive Web App (PWA)
- 🔔 Browser notifications

## Contributing

To contribute:
1. Test changes across browsers
2. Maintain code style consistency
3. Update documentation
4. Ensure responsive design works

## License

This project is part of a learning exercise and is free to use and modify.