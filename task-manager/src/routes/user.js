const express = require('express');
const User = require('../db/models/user');
const userRouter = new express.Router();

userRouter.post('/users', (req, res) => {  
  const user = new User(req.body);
  user.save().then((result) => res.status(201).send(`User created successfully!${result}`)).catch( error => res.status(400).send(error));  
});

userRouter.get('/users', (req, res) => {
  User.find({}).then(users => res.send(users)).catch(error => res.status(500).send());
});

userRouter.get('/users/:id', (req, res) => {
  console.log(req.params.id)
  User.findById(req.params.id).then(user => {
    if(!user) {
      return res.status(404).send();
    }

    return res.send(user);
  }).catch(error => {
    return res.status(500).send(error);
  });
});

userRouter.patch('/users/:id', async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['name', 'age', 'password', 'email'];
  const isAllowedOperation = updates.every(update => allowedUpdates.includes(update));

  if(!isAllowedOperation) {
    return res.status(400).send('Invalid request!');
  }

  try {
    const user = await User.findById(req.params.id);
    
    if(!user) {
      res.status(404).send();
    }

    updates.forEach( updateKey => user[updateKey] = req.body[updateKey]);
    await user.save();

    res.send(user);
  }
  catch(error) {
    res.status(500).send(error);
  }
});

userRouter.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
  
    if(!user) {
      return res.status(404).send();
    }

    res.send(user);
  }
  catch(error) {
    res.send(error);
  }
});

module.exports = userRouter;