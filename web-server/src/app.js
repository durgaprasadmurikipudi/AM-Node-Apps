const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();

const publicPath = path.join(__dirname, '../public');
const viewsPath = path.join(__dirname, '/templates/views/');
const partialsPath = path.join(__dirname, '/templates/partials/')

//Setting template engine and the path
app.set('view engine', 'hbs');
app.set('views', viewsPath);
hbs.registerPartials(partialsPath);

// setting up public folder to setup
app.use(express.static(publicPath));

app.get('/', (req, res) => {
  res.render('index', { content: 'so whats up buddy!' });
});

app.listen(3000, () => {
  console.log('Server got started!');
});