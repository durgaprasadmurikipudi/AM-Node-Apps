const jwt = require('jsonwebtoken');
const User = require('../db/models/user');

const auth = async (req, res, next) => {
  const token = req.header('Authorization').replace('Bearer ', '');
  const decoded = jwt.verify(token, 'Racharaja24!');
  const user = await User.findOne({ _id: decoded._id, 'tokens.token': token });

  if(!user) {
    res.status(500).send('User not found!')
    throw new Error('User not found!');
  }

  req.userBody = user;
  req.token = token;
  console.log(user);
  next();
};

module.exports = auth;