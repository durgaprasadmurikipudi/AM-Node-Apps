const express = require('express');
const User = require('../db/models/user');
const userRouter = new express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');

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

const upload = multer({
  /* dest: 'avatar', */
  limits: {
    fileSize: 1000000
  },
  fileFilter(req, file, cb) {
    if(!file.originalname.match(/\.(jpg|jpeg|png)$/)) {
      cb(new Error('File msut be a image'));
    }

    cb(undefined, true);
  }
});

userRouter.post('/users/me/avatar', auth, upload.single('avatar'), async (req, res) => {
  req.userBody.avatar = req.file.buffer;
  await req.userBody.save();
  res.send();
}, (error, req, res, next) => {
  res.status(400).send({ errorMessage: error.message });
});

userRouter.delete('/users/me/avatar', auth, async (req, res) => {
  req.userBody.avatar = undefined;
  await req.userBody.save();
  res.send();
});

userRouter.get('users/:id/avatar', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if(!user || !user.avatar) {
      throw new Error('User / avatar not found!')
    }

    res.set('Content-Type', 'image/jpg')
    res.send(user.avatar);

    // In this case, just mention the image like <img src="localhost:3000/users/<id>/avatar" />
  }
  catch(e) {
    res.status(404).send(e);
  }
})

// To render it to an img, <img src="data:image/jpg;base64,<binary data stored in mongodb in base64 format>"

module.exports = userRouter;