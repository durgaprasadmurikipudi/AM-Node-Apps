const express = require('express');
const Task = require('../db/models/task');
const taskRouter = new express.Router();

taskRouter.post('/tasks', (req, res) => {  
  const task = new Task(req.body);
  task.save().then((result) => res.status(201).send(`Task created successfully!${result}`)).catch( error => res.status(400).send(error));  
});

taskRouter.get('/tasks', (req, res) => {
  Task.find({}).then(tasks => res.send(tasks)).catch(error => res.status(500).send());
});

taskRouter.get('/tasks/:id', (req, res) => {
  console.log(req.params.id)
  Task.findById(req.params.id).then(task => {
    if(!task) {
      return res.status(404).send();
    }

    return res.send(task);
  }).catch(error => {
    return res.status(500).send(error);
  });
});

taskRouter.patch('/tasks/:id', async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['name', 'age', 'password', 'email'];
  const isAllowedOperation = updates.every(update => allowedUpdates.includes(update));

  if(!isAllowedOperation) {
    return res.status(400).send('Invalid request!');
  }

  try {
    const task = await Task.findById(req.params.id);

    if(!task) {
      res.status(404).send();
    }

    updates.forEach( updateKey => task[updateKey] = req.body[updateKey]);
    await task.save();

    res.send(task);
  }
  catch(error) {
    res.status(500).send(error);
  }
});

taskRouter.delete('/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
  
    if(!task) {
      return res.status(404).send();
    }

    res.send(task);
  }
  catch(error) {
    res.send(error);
  }
});

module.exports = taskRouter;