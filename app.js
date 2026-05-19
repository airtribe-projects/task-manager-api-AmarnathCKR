const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let tasks = [
  {
    id: 1,
    title: 'Set up environment',
    description: 'Install Node.js, npm, and git',
    completed: true,
  },
];

function validateTask(task) {
  return (
    task &&
    typeof task.title === 'string' &&
    task.title.trim().length > 0 &&
    typeof task.description === 'string' &&
    task.description.trim().length > 0 &&
    typeof task.completed === 'boolean'
  );
}

function getNextTaskId() {
  return tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;
}

app.get('/tasks', (req, res) => {
  res.status(200).json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }

  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.status(200).json(task);
});

app.post('/tasks', (req, res) => {
  const newTask = req.body;
  if (!validateTask(newTask)) {
    return res.status(400).json({ error: 'Invalid task data' });
  }

  const task = {
    id: getNextTaskId(),
    title: newTask.title.trim(),
    description: newTask.description.trim(),
    completed: newTask.completed,
  };

  tasks.push(task);
  res.status(201).json(task);
});

app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }

  const existingTaskIndex = tasks.findIndex((item) => item.id === id);
  if (existingTaskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const updatedTask = req.body;
  if (!validateTask(updatedTask)) {
    return res.status(400).json({ error: 'Invalid task data' });
  }

  tasks[existingTaskIndex] = {
    id,
    title: updatedTask.title.trim(),
    description: updatedTask.description.trim(),
    completed: updatedTask.completed,
  };

  res.status(200).json(tasks[existingTaskIndex]);
});

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }

  const existingTaskIndex = tasks.findIndex((item) => item.id === id);
  if (existingTaskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(existingTaskIndex, 1);
  res.status(200).json({ message: 'Task deleted successfully' });
});

if (require.main === module) {
  app.listen(port, (err) => {
    if (err) {
      return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
  });
}

module.exports = app;
