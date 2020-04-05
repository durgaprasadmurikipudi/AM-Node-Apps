const request = require('supertest');
const app = require('../src/app');
const User = require('../src/db/models/user');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const userOneId = new mongoose.Types.ObjectId();
const userOne = {
  _id: userOneId,
  name: 'Racha',
  email: 'Racharaja@racha.com',
  password: 'Racharaja...',
  tokens: [{
    token: jwt.sign({ _id: userOneId }, 'Racharaja24!')
  }]
};

beforeEach( async () => {
  await User.deleteMany({});
  await new User(userOne).save();
});

test('Creating a user successfully', async () => {
  await request(app).post('/users').send({
    name: 'mdp',
    email: 'mdp@gmail.com',
    password: 'haitscool'
  }).expect(201);
});

test('User logins successfully if there are credentials', async () => {
  await request(app).post('/users/login').send({
    email: userOne.email,
    password: userOne.password
  }).expect(200);
});

test('should get profile for login user', async () => {
  await request(app)    
    .get('/users/me')
    .set('Authorization', `Bearer ${userOne.tokens[0].token}`)
    .send()
    .expect(200);
})

test('should upload avatar image ', async () => {
  const response = await request(app)
        .post('/users/me/avatar')
        .set('Authorization', `Bearer ${userOne.tokens[0].token}`)
        .attach('avatar', '__tests__/fixtures/profile-pic.jpg')
        .expect(200);
  console.log(response);
})