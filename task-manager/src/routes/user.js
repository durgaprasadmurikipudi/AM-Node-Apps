const express = require('express');
const User = require('../db/models/user');
const userRouter = new express.Router();
const auth = require('../middleware/auth');

userRouter.post('/users', async (req, res) => {  
  try { 
    const user = new User(req.body);
    await user.save();
    const token = await user.generateAuthToken();
    res.status(201).send({ user: user.getPublicProfile(), token });
  }
  catch(e) {
    console.log(e);
    res.status(400).send(e); 
  }
});

userRouter.get('/users/me', auth, (req, res) => {  
  res.send(req.userBody)
});

userRouter.patch('/users/me', auth, async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['name', 'age', 'password', 'email'];
  const isAllowedOperation = updates.every(update => allowedUpdates.includes(update));

  if(!isAllowedOperation) {
    return res.status(400).send('Invalid request!');
  }

  try {
    const user = req.userBody;
    
    updates.forEach( updateKey => user[updateKey] = req.body[updateKey]);
    await user.save();

    res.send(user.getPublicProfile());
  }
  catch(error) {
    console.log(error)
    res.status(500).send();
  }
});

userRouter.delete('/users/me', auth, async (req, res) => {
  try {
    const user = req.userBody;
  
    await user.remove();
    res.send(user.getPublicProfile());
  }
  catch(error) {
    res.send(error);
  }
});

userRouter.post('/users/login', async (req, res) => {
  try {
    const user = await User.findByCredential(req.body.email, req.body.password);
    const token = await user.generateAuthToken();
    res.send({user: user.getPublicProfile(), token});
  }
  catch(e) {
    console.log(e);
    res.status(400).send();
  }
  
});

userRouter.post('/users/logout', auth, async (req, res) => {
  try {
    req.userBody.tokens = req.userBody.tokens.filter( tokenObj => tokenObj.token !== req.token);  
    await req.userBody.save();
    res.send(req.userBody.getPublicProfile());
  }
  catch(e) {
    res.status(500).send();
  }
});

module.exports = userRouter;