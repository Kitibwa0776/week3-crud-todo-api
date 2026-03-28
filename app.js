const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// In-memory data store
let todos = [
  { id: 1, task: 'Learn Express', completed: false },
  { id: 2, task: 'Build a Todo API', completed: false },
  { id: 3, task: 'Deploy to production', completed: true }
];

let nextId = 4;

// GET /todos - Read all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// GET /todos/active - Get all incomplete todos (bonus) - must be before /:id route
app.get('/todos/active', (req, res) => {
  const activeTodos = todos.filter(t => !t.completed);
  res.json(activeTodos);
});

// GET /todos/:id - Read single todo by ID
app.get('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  res.json(todo);
});

// POST /todos - Create a new todo (with validation)
app.post('/todos', (req, res) => {
  // Validation: task field is required
  if (!req.body.task || req.body.task.trim() === '') {
    return res.status(400).json({ message: 'Task field is required' });
  }

  const newTodo = {
    id: nextId++,
    task: req.body.task,
    completed: req.body.completed || false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PUT /todos/:id - Update a todo
app.put('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  if (req.body.task !== undefined) {
    if (req.body.task.trim() === '') {
      return res.status(400).json({ message: 'Task cannot be empty' });
    }
    todo.task = req.body.task;
  }

  if (req.body.completed !== undefined) {
    todo.completed = req.body.completed;
  }

  res.json(todo);
});

// DELETE /todos/:id - Delete a todo
app.delete('/todos/:id', (req, res) => {
  const index = todos.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  const deletedTodo = todos.splice(index, 1);
  res.json(deletedTodo[0]);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Todo API listening on port ${PORT}`);
});
