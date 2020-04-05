const express = require('express');
const Task = require('../db/models/task');
const taskRouter = new express.Router();
const auth = require('../middleware/auth');

taskRouter.post('/tasks', auth, (req, res) => {  
  try {
    const task = new Task({ ...req.body, owner: req.userBody._id });
    task.save().then((result) => res.status(201).send(`Task created successfully!${result}`)).catch( error => res.status(400).send(error));  
  }
  catch(e) {  
    res.status(500).send(e)
  }
});

taskRouter.get('/tasks', auth, async (req, res) => {
 try{ 
   const match = {};
   const sort = {}

   if(req.query.completed) {
     match.completed = req.query.completed === 'true' ? true: false;
   }  

if(req.query.sortBy) {
  const parts = req.query.sortBy.split(':');
  sort[parts[0]] = parts[1] === 'asc' ? 1 : -1;
}

   //return res.send(await Task.find({ owner: req.userBody._id }));
   //console.log(await Task.find({ owner: req.userBody._id }))
   await req.userBody.populate({
     path: 'tasks',
     match,
     options: {
       limit: parseInt(match.query.limit || '10'),
       skip: parseInt(match.query.skip || '0'),
       sort
     }
   }).execPopulate();
   res.send(req.userBody.tasks);
}
catch(e) {  
  res.status(500).send(e)}
});

taskRouter.get('/tasks/:id', auth, async (req, res) => {
  try{
  console.log(req.params.id)
  const task = await Task.findOne({ _id: req.params.id, owner: req.userBody._id });
  if(!task) {
    return res.status(400).send()
  }
  res.send(task);
  }
  catch(e) {  
    console.log(e)
    res.status(500).send(e)}
});

taskRouter.patch('/tasks/:id', auth, async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['name', 'age', 'password', 'email'];
  const isAllowedOperation = updates.every(update => allowedUpdates.includes(update));

  if(!isAllowedOperation) {
    return res.status(400).send('Invalid request!');
  }

  try {
    const task = await Task.findOne( { _id: req.params.id, owner: req.userBody._id });

    if(!task) {
      res.status(404).send('User/Task not found!');
    }

    updates.forEach( updateKey => task[updateKey] = req.body[updateKey]);
    await task.save();

    res.send(task);
  }
  catch(error) {
    res.status(500).send(error);
  }
});

taskRouter.delete('/tasks/:id', auth,  async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete( { _id: req.params.id, owner: req.authBody._id });
  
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