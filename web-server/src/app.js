const express = require('express');
const path = require('path');
const hbs = require('hbs');
const forecast = require('../../weather-app/utils/forecast');
const geocode = require('../../weather-app/utils/geocode');

const app = express();
const port = process.env.PORT || 3000;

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
  res.render('index', { titleCaption: 'Welcome to weather app' });
});

app.get('/about', (req, res) => {
  res.render('about', { titleCaption: 'This is just a normal weather app, so whatsup buddy?' });
});

app.get('/help', (req, res) => {
  res.render('help', { titleCaption: 'Need help buddy?' });
});

app.get('/weather', (req, res) => {
  if(!req.query.address) {
    return res.send('address query param is required!');
  }

  geocode(req.query.address, (error, result) => {
    if(error) {
      return res.send(error);
    }

    forecast(result.coordinates, (error, data) => {
      if(error) {
        return res.send(error);
      }

      res.send({
        summary: data.summary,
        rainProbability: data.precipProbability * 100 + ('%'),
        temparatureRange: data.temperatureLow + ' to ' + data.temperatureHigh,
        requestedData: result,
        rawData: data
      });
    });
  });

});

app.get('*', (req, res) => {
  res.render('404', {
    titleCaption: 'Error: 404!!'
  });
});

app.listen(port, () => {
  console.log('Server got started at port: ' + port);
});