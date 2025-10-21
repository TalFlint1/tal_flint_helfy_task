const express = require('express');
const router = express.Router();
const validateTask = require('../middleware/validation');

// In-memory data storage
let tasks = [
  {
    id: 1,
    title: 'Task1',
    description: 'Dummy item number 1',
    priority: 'high',
    completed: false,
    createdAt: new Date()
  },
  {
    id: 2,
    title: 'Task2',
    description: 'Dummy item number 2',
    priority: 'medium',
    completed: false,
    createdAt: new Date()
  }
];

let nextId = 3;

// Get all tasks
router.get('/', (req, res) => {
  res.json(tasks);
});

// Create a new task
router.post('/', validateTask, (req, res) => {
  const { title, description, priority } = req.body;
  
  const newTask = {
    id: nextId++,
    title,
    description: description || '',
    priority: priority || 'medium',
    completed: false,
    createdAt: new Date()
  };
  
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update a task
router.put('/:id', validateTask, (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);
  
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  const { title, description, priority, completed } = req.body;
  
  task.title = title || task.title;
  task.description = description !== undefined ? description : task.description;
  task.priority = priority || task.priority;
  if (completed !== undefined) task.completed = completed;
  
  res.json(task);
});

// Delete a task
router.delete('/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === taskId);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  const deletedTask = tasks.splice(index, 1);
  res.json(deletedTask[0]);
});

// Toggle task completion
router.patch('/:id/toggle', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);
  
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  task.completed = !task.completed;
  res.json(task);
});

module.exports = router;