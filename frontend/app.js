/*
 * ===================================
 * TODO APP - JAVASCRIPT FRONTEND
 * ===================================
 * 
 * This file handles all the frontend logic for our todo application.
 * It communicates with the Flask backend API to perform CRUD operations
 * (Create, Read, Update, Delete) on todos.
 * 
 * Key Concepts Covered:
 * - Async/Await for handling asynchronous operations
 * - Fetch API for making HTTP requests
 * - DOM manipulation for updating the user interface
 * - Error handling with try-catch blocks
 * - Event listeners for user interactions
 */

// ===================================
// CONFIGURATION
// ===================================

/*
 * API_BASE_URL: The base URL of our Flask backend API
 * 
 * This is where our backend server is running. All API requests
 * will be made to endpoints under this URL.
 * 
 * Example endpoints:
 * - http://localhost:8000/api/todos (get all todos)
 * - http://localhost:8000/api/todos/1 (get todo with id 1)
 */
const API_BASE_URL = 'http://localhost:8000/api';

// ===================================
// STATE MANAGEMENT
// ===================================

/*
 * todos: An array that stores all our todo items
 * 
 * This is our "single source of truth" for the todo data.
 * Whenever we fetch, create, update, or delete a todo, we update
 * this array and then re-render the UI to reflect the changes.
 * 
 * Each todo object has this structure:
 * {
 *   id: 1,
 *   title: "Buy groceries",
 *   description: "Milk, eggs, bread",
 *   completed: false,
 *   created_at: "2026-01-31T13:40:00.000000"
 * }
 */
let todos = [];

// ===================================
// DOM ELEMENTS
// ===================================

/*
 * DOM Elements: References to HTML elements we'll interact with
 * 
 * We store references to frequently used DOM elements in variables
 * so we don't have to search for them every time we need them.
 * This improves performance and makes our code cleaner.
 * 
 * getElementById() finds an element by its 'id' attribute in the HTML.
 */
const todoForm = document.getElementById('todoForm');
const todoTitle = document.getElementById('todoTitle');
const todoDescription = document.getElementById('todoDescription');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const loadingIndicator = document.getElementById('loadingIndicator');
const errorMessage = document.getElementById('errorMessage');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');

// ===================================
// API FUNCTIONS
// ===================================

/*
 * These functions handle communication with our Flask backend API.
 * They use the Fetch API to make HTTP requests and async/await
 * to handle the asynchronous nature of network requests.
 * 
 * WHY ASYNC/AWAIT?
 * ----------------
 * Network requests take time - we don't know exactly when the server
 * will respond. Instead of blocking our entire application while waiting,
 * we use async/await to:
 * 
 * 1. Mark functions as 'async' - tells JavaScript this function will
 *    perform asynchronous operations
 * 
 * 2. Use 'await' before async operations - tells JavaScript to wait
 *    for this operation to complete before moving to the next line
 * 
 * 3. Keep the UI responsive - the browser can handle other tasks
 *    while waiting for the network request
 * 
 * Example without async/await (callback hell):
 * fetch(url).then(response => {
 *   return response.json();
 * }).then(data => {
 *   // do something with data
 * }).catch(error => {
 *   // handle error
 * });
 * 
 * With async/await (much cleaner):
 * const response = await fetch(url);
 * const data = await response.json();
 */

/**
 * fetchTodos - Retrieves all todos from the backend
 * 
 * This function is called when the page loads to display existing todos.
 * 
 * FLOW:
 * 1. Show loading indicator to user
 * 2. Make GET request to /api/todos endpoint
 * 3. Check if request was successful (response.ok)
 * 4. Convert response to JSON format
 * 5. Update our local todos array
 * 6. Render todos to the page
 * 7. Update statistics
 * 8. Handle any errors that occur
 * 9. Hide loading indicator
 * 
 * ERROR HANDLING:
 * We use try-catch to handle errors gracefully. If anything goes wrong
 * (network error, server error, etc.), the catch block will execute
 * and show a user-friendly error message instead of crashing.
 */
async function fetchTodos() {
    try {
        // Show loading spinner to indicate we're fetching data
        showLoading(true);
        
        // Clear any previous error messages
        hideError();
        
        /*
         * fetch() makes an HTTP request to the specified URL
         * By default, fetch() makes a GET request
         * 
         * await tells JavaScript to wait for the request to complete
         * before moving to the next line
         */
        const response = await fetch(`${API_BASE_URL}/todos`);
        
        /*
         * Check if the request was successful
         * response.ok is true if status code is 200-299
         * If not successful, throw an error to jump to catch block
         */
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        /*
         * response.json() converts the response body from JSON string
         * to a JavaScript object/array
         * 
         * This is also asynchronous, so we use await
         */
        const data = await response.json();
        
        /*
         * Update our local state with the fetched todos
         * This array will be used to render the UI
         */
        todos = data;
        
        /*
         * Update the user interface with the new data
         * These functions are defined below
         */
        renderTodos();
        updateStats();
        
    } catch (error) {
        /*
         * If anything goes wrong in the try block, this catch block executes
         * 
         * Common errors:
         * - Network error (backend not running)
         * - Server error (500 status code)
         * - Invalid JSON response
         * 
         * We log the error for developers and show a user-friendly message
         */
        console.error('Error fetching todos:', error);
        showError('Failed to load todos. Please make sure the backend server is running.');
        
    } finally {
        /*
         * The finally block ALWAYS executes, whether there was an error or not
         * Perfect for cleanup tasks like hiding the loading indicator
         */
        showLoading(false);
    }
}

/**
 * createTodo - Creates a new todo item
 * 
 * @param {string} title - The title of the todo (required)
 * @param {string} description - The description of the todo (optional)
 * 
 * This function is called when the user submits the form.
 * 
 * FLOW:
 * 1. Show loading indicator
 * 2. Make POST request with todo data in JSON format
 * 3. Check if request was successful
 * 4. Get the newly created todo from response
 * 5. Add it to the beginning of our todos array
 * 6. Re-render the UI
 * 7. Clear the form inputs
 * 8. Focus back on the title input for next todo
 * 
 * WHY POST REQUEST?
 * POST is used to CREATE new resources on the server.
 * We send the todo data in the request body as JSON.
 */
async function createTodo(title, description) {
    try {
        showLoading(true);
        hideError();
        
        /*
         * fetch() with options object for POST request
         * 
         * method: 'POST' - tells the server we're creating something new
         * headers: tells the server we're sending JSON data
         * body: the actual data we're sending (must be a JSON string)
         */
        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            /*
             * JSON.stringify() converts a JavaScript object to a JSON string
             * The server expects JSON format, not a JavaScript object
             */
            body: JSON.stringify({ title, description }),
        });
        
        /*
         * Check for errors
         * If the server returns an error (like validation error),
         * we try to get the error message from the response
         */
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to create todo');
        }
        
        /*
         * Get the newly created todo from the response
         * The server returns the complete todo object with id and timestamp
         */
        const newTodo = await response.json();
        
        /*
         * unshift() adds the new todo to the BEGINNING of the array
         * This makes new todos appear at the top of the list
         * 
         * Alternative: push() would add to the end
         */
        todos.unshift(newTodo);
        
        // Update the UI to show the new todo
        renderTodos();
        updateStats();
        
        /*
         * Clear the form inputs after successful creation
         * This prepares the form for the next todo
         */
        todoTitle.value = '';
        todoDescription.value = '';
        
        /*
         * focus() puts the cursor back in the title input
         * This allows the user to quickly add another todo
         */
        todoTitle.focus();
        
    } catch (error) {
        console.error('Error creating todo:', error);
        showError(error.message || 'Failed to create todo');
    } finally {
        showLoading(false);
    }
}

/**
 * updateTodo - Updates an existing todo
 * 
 * @param {number} id - The ID of the todo to update
 * @param {object} updates - Object containing fields to update
 * 
 * This function is called when the user toggles the checkbox
 * or edits a todo.
 * 
 * WHY PUT REQUEST?
 * PUT is used to UPDATE existing resources on the server.
 * We send only the fields that need to be updated.
 * 
 * Example updates object:
 * { completed: true }
 * { title: "New title", description: "New description" }
 */
async function updateTodo(id, updates) {
    try {
        showLoading(true);
        hideError();
        
        /*
         * PUT request to update a specific todo
         * Note the URL includes the todo ID: /todos/1, /todos/2, etc.
         */
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updates),
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update todo');
        }
        
        /*
         * Get the updated todo from the server
         * The server returns the complete updated todo object
         */
        const updatedTodo = await response.json();
        
        /*
         * Update our local todos array
         * 
         * findIndex() searches the array and returns the position (index)
         * of the todo with the matching id
         * 
         * If found (index !== -1), we replace the old todo with the updated one
         */
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            todos[index] = updatedTodo;
        }
        
        // Re-render to show the changes
        renderTodos();
        updateStats();
        
    } catch (error) {
        console.error('Error updating todo:', error);
        showError(error.message || 'Failed to update todo');
    } finally {
        showLoading(false);
    }
}

/**
 * deleteTodo - Deletes a todo
 * 
 * @param {number} id - The ID of the todo to delete
 * 
 * This function is called when the user clicks the delete button.
 * 
 * WHY DELETE REQUEST?
 * DELETE is used to REMOVE resources from the server.
 * We only need to specify which todo to delete (by ID in the URL).
 * 
 * CONFIRMATION:
 * We use confirm() to ask the user to confirm deletion.
 * This prevents accidental deletions.
 */
async function deleteTodo(id) {
    /*
     * confirm() shows a browser dialog with OK and Cancel buttons
     * Returns true if user clicks OK, false if Cancel
     * 
     * If user cancels, we return early (exit the function)
     */
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }
    
    try {
        showLoading(true);
        hideError();
        
        /*
         * DELETE request to remove a specific todo
         * No body needed - the ID in the URL tells the server what to delete
         */
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE',
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to delete todo');
        }
        
        /*
         * Remove the todo from our local array
         * 
         * filter() creates a new array with only the todos that pass the test
         * We keep all todos EXCEPT the one with the matching id
         * 
         * Example: if id is 2, this keeps todos with id 1, 3, 4, etc.
         */
        todos = todos.filter(t => t.id !== id);
        
        // Update the UI to remove the deleted todo
        renderTodos();
        updateStats();
        
    } catch (error) {
        console.error('Error deleting todo:', error);
        showError(error.message || 'Failed to delete todo');
    } finally {
        showLoading(false);
    }
}

/**
 * toggleComplete - Toggles the completion status of a todo
 * 
 * @param {number} id - The ID of the todo to toggle
 * 
 * This is a convenience function that finds the todo and calls
 * updateTodo with the opposite completion status.
 * 
 * Example: if completed is false, it becomes true, and vice versa
 */
async function toggleComplete(id) {
    /*
     * find() searches the array and returns the first todo
     * that matches the condition (id matches)
     * 
     * Returns undefined if not found
     */
    const todo = todos.find(t => t.id === id);
    
    // If todo not found, exit early
    if (!todo) return;
    
    /*
     * Call updateTodo with the opposite completion status
     * !todo.completed means "not todo.completed"
     * 
     * If completed is true, !true = false
     * If completed is false, !false = true
     */
    await updateTodo(id, { completed: !todo.completed });
}

// ===================================
// UI FUNCTIONS
// ===================================

/*
 * These functions handle updating the user interface (DOM manipulation).
 * They don't make API calls - they just update what the user sees.
 */

/**
 * renderTodos - Renders all todos to the page
 * 
 * This function is called whenever the todos array changes.
 * It clears the current list and creates fresh HTML for each todo.
 * 
 * DOM MANIPULATION:
 * We use JavaScript to create and modify HTML elements dynamically.
 * This is more efficient than reloading the entire page.
 */
function renderTodos() {
    /*
     * Clear the current list
     * innerHTML = '' removes all child elements
     */
    todoList.innerHTML = '';
    
    /*
     * Show empty state if no todos exist
     * This provides a better user experience than showing nothing
     */
    if (todos.length === 0) {
        emptyState.style.display = 'block';
        todoList.style.display = 'none';
        return; // Exit early - nothing to render
    }
    
    // Hide empty state and show the list
    emptyState.style.display = 'none';
    todoList.style.display = 'flex';
    
    /*
     * Render each todo
     * 
     * forEach() loops through each item in the array
     * For each todo, we create an HTML element and add it to the list
     */
    todos.forEach(todo => {
        const todoElement = createTodoElement(todo);
        todoList.appendChild(todoElement);
    });
}

/**
 * createTodoElement - Creates the HTML for a single todo
 * 
 * @param {object} todo - The todo object to render
 * @returns {HTMLElement} - The created DOM element
 * 
 * This function creates a complete HTML structure for one todo item.
 * It includes the checkbox, title, description, date, and buttons.
 * 
 * SECURITY NOTE:
 * We use escapeHtml() to prevent XSS (Cross-Site Scripting) attacks.
 * This ensures user input is displayed as text, not executed as code.
 */
function createTodoElement(todo) {
    /*
     * createElement() creates a new HTML element
     * We create a div that will contain all the todo's content
     */
    const div = document.createElement('div');
    
    /*
     * className sets the CSS classes for styling
     * We add 'completed' class if the todo is completed
     * This allows us to style completed todos differently (strikethrough, opacity)
     */
    div.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    
    /*
     * dataset.id stores the todo ID as a data attribute
     * This allows us to identify which todo this element represents
     * 
     * In HTML, this becomes: <div data-id="1">
     */
    div.dataset.id = todo.id;
    
    /*
     * Format the date for display
     * 
     * new Date() creates a Date object from the ISO string
     * toLocaleDateString() formats it in a human-readable way
     * 
     * Example: "2026-01-31T13:40:00" becomes "Jan 31, 2026"
     */
    const date = new Date(todo.created_at);
    const formattedDate = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
    
    /*
     * innerHTML sets the HTML content of the element
     * 
     * We use template literals (backticks) to create multi-line HTML
     * ${} allows us to insert JavaScript values into the string
     * 
     * IMPORTANT: We use escapeHtml() to prevent XSS attacks
     * This converts special characters like < > to safe versions
     */
    div.innerHTML = `
        <div class="todo-header">
            <input 
                type="checkbox" 
                class="todo-checkbox" 
                ${todo.completed ? 'checked' : ''}
                onchange="toggleComplete(${todo.id})"
            >
            <div class="todo-content">
                <div class="todo-title">${escapeHtml(todo.title)}</div>
                ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
                <div class="todo-meta">
                    <span>📅 ${formattedDate}</span>
                    <span>${todo.completed ? '✅ Completed' : '⏳ Active'}</span>
                </div>
                <div class="todo-actions">
                    <button class="btn btn-danger" onclick="deleteTodo(${todo.id})">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return div;
}

/**
 * updateStats - Updates the statistics display
 * 
 * This function calculates and displays:
 * - Total number of todos
 * - Number of active (incomplete) todos
 * - Number of completed todos
 * 
 * ARRAY METHODS:
 * - length: returns the number of items in an array
 * - filter(): creates a new array with items that pass a test
 */
function updateStats() {
    // Total is simply the length of the array
    const total = todos.length;
    
    /*
     * filter() creates a new array with only completed todos
     * t => t.completed is a test function that returns true/false
     * 
     * For each todo (t), check if t.completed is true
     * Keep only the todos where this is true
     * Then count them with .length
     */
    const completed = todos.filter(t => t.completed).length;
    
    // Active todos = total - completed
    const active = total - completed;
    
    /*
     * textContent sets the text inside an element
     * This is safer than innerHTML when displaying plain text
     */
    totalCount.textContent = total;
    activeCount.textContent = active;
    completedCount.textContent = completed;
}

/**
 * showLoading - Shows or hides the loading indicator
 * 
 * @param {boolean} show - true to show, false to hide
 * 
 * This provides visual feedback that something is happening.
 * Users know to wait instead of clicking multiple times.
 */
function showLoading(show) {
    /*
     * style.display controls whether an element is visible
     * 'block' makes it visible, 'none' hides it
     * 
     * We use a ternary operator: condition ? valueIfTrue : valueIfFalse
     */
    loadingIndicator.style.display = show ? 'block' : 'none';
}

/**
 * showError - Displays an error message to the user
 * 
 * @param {string} message - The error message to display
 * 
 * This provides user-friendly error messages instead of
 * technical error codes or silent failures.
 */
function showError(message) {
    // Set the error message text
    errorMessage.textContent = message;
    
    // Make the error message visible
    errorMessage.style.display = 'block';
    
    /*
     * setTimeout() executes a function after a delay
     * Here we automatically hide the error after 5 seconds (8000 milliseconds)
     * 
     * This prevents the error from staying on screen forever
     */
    setTimeout(() => {
        hideError();
    }, 8000);
}

/**
 * hideError - Hides the error message
 */
function hideError() {
    errorMessage.style.display = 'none';
}

/**
 * escapeHtml - Escapes HTML special characters
 * 
 * @param {string} text - The text to escape
 * @returns {string} - The escaped text
 * 
 * SECURITY: This prevents XSS (Cross-Site Scripting) attacks
 * 
 * If a user enters: <script>alert('hack')</script>
 * This converts it to: <script>alert('hack')</script>
 * 
 * The browser displays it as text instead of executing it as code.
 * 
 * HOW IT WORKS:
 * 1. Create a temporary div element
 * 2. Set textContent (which automatically escapes HTML)
 * 3. Read innerHTML (which gives us the escaped version)
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===================================
// EVENT LISTENERS
// ===================================

/*
 * Event listeners "listen" for user actions (clicks, key presses, etc.)
 * and execute functions when those actions occur.
 * 
 * This is how we make our app interactive!
 */

/**
 * Form submission handler
 * 
 * This runs when the user submits the form (clicks Add Todo or presses Enter)
 * 
 * addEventListener() attaches a function to an event
 * 'submit' is the event type (form submission)
 * The function receives an event object (e) with information about the event
 */
todoForm.addEventListener('submit', async (e) => {
    /*
     * preventDefault() stops the default form behavior
     * 
     * By default, forms reload the page when submitted
     * We don't want that - we want to handle it with JavaScript
     */
    e.preventDefault();
    
    /*
     * Get the values from the input fields
     * trim() removes whitespace from the beginning and end
     * 
     * Example: "  Buy milk  " becomes "Buy milk"
     */
    const title = todoTitle.value.trim();
    const description = todoDescription.value.trim();
    
    /*
     * Validate that title is not empty
     * If empty, show error and exit early
     */
    if (!title) {
        showError('Please enter a todo title');
        return;
    }
    
    // Create the todo (this is an async function, so we use await)
    await createTodo(title, description);
});

/**
 * Keyboard shortcut for description field
 * 
 * This allows users to submit the form by pressing Ctrl+Enter
 * while typing in the description field.
 * 
 * This is a common UX pattern in messaging apps.
 */
todoDescription.addEventListener('keydown', (e) => {
    /*
     * Check if Ctrl+Enter was pressed
     * e.key is the key that was pressed
     * e.ctrlKey is true if Ctrl was held down
     */
    if (e.key === 'Enter' && e.ctrlKey) {
        /*
         * Trigger form submission programmatically
         * dispatchEvent() fires an event as if the user did it
         */
        todoForm.dispatchEvent(new Event('submit'));
    }
});

// ===================================
// INITIALIZATION
// ===================================

/**
 * init - Initializes the application
 * 
 * This function runs when the page loads.
 * It sets up the app and loads the initial data.
 * 
 * ASYNC INITIALIZATION:
 * We make this async so we can use await for the API calls.
 */
async function init() {
    console.log('Initializing Todo App...');
    console.log('API Base URL:', API_BASE_URL);
    
    /*
     * Check if backend is running
     * 
     * We try to connect to the health endpoint
     * If it fails, we show an error and don't try to load todos
     */
    try {
        const response = await fetch(`${API_BASE_URL}/health`);
        if (response.ok) {
            console.log('✅ Backend is running');
        }
    } catch (error) {
        console.error('❌ Backend is not running');
        showError('Cannot connect to backend server. Please start the Flask server first.');
        return; // Exit early - no point trying to load todos
    }
    
    // Load todos from the backend
    await fetchTodos();
    
    /*
     * Focus on the title input
     * This allows the user to start typing immediately
     */
    todoTitle.focus();
    
    console.log('✅ Todo App initialized successfully');
}

/*
 * Start the app when the DOM is ready
 * 
 * We need to wait for the HTML to load before we can access elements
 * 
 * document.readyState tells us if the page is still loading
 * If loading, we wait for 'DOMContentLoaded' event
 * If already loaded, we call init() immediately
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===================================
// KEYBOARD SHORTCUTS
// ===================================

/*
 * Global keyboard shortcuts
 * 
 * These work anywhere on the page, not just in specific inputs
 */
document.addEventListener('keydown', (e) => {
    /*
     * Ctrl/Cmd + K to focus on input
     * 
     * e.ctrlKey is true if Ctrl is pressed (Windows/Linux)
     * e.metaKey is true if Cmd is pressed (Mac)
     * 
     * preventDefault() stops the browser's default action
     * (some browsers use Ctrl+K for search)
     */
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        todoTitle.focus();
    }
});

/*
 * ===================================
 * SUMMARY OF KEY CONCEPTS
 * ===================================
 * 
 * 1. ASYNC/AWAIT:
 *    - Used for operations that take time (network requests)
 *    - Makes asynchronous code look synchronous
 *    - Always use try-catch for error handling
 * 
 * 2. FETCH API:
 *    - Modern way to make HTTP requests
 *    - Returns a Promise (use await to get the result)
 *    - Methods: GET (read), POST (create), PUT (update), DELETE (delete)
 * 
 * 3. ERROR HANDLING:
 *    - try-catch blocks catch errors
 *    - Always provide user-friendly error messages
 *    - Log technical details to console for debugging
 * 
 * 4. DOM MANIPULATION:
 *    - Use JavaScript to update HTML dynamically
 *    - More efficient than reloading the page
 *    - Always escape user input to prevent XSS
 * 
 * 5. EVENT LISTENERS:
 *    - Make the app interactive
 *    - Listen for user actions (clicks, key presses, etc.)
 *    - Execute functions in response to events
 * 
 * 6. STATE MANAGEMENT:
 *    - Keep data in JavaScript variables (todos array)
 *    - Update state when data changes
 *    - Re-render UI to reflect state changes
 */

// Made with Bob
