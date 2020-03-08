const request = require('request');
const tokens = require('./app-config/apiTokens');
const geocode = require('./utils/geocode');

const getUrl = coordinates => `https://api.darksky.net/forecast/${tokens.darksky_token}/${coordinates}?units=si`;

request({ url, json:true }, (error, response) => {
  if(error) {
    console.log('Error while making the request', error);
    return;
  };

  const { body: { error } = {} } = response;

  if(error) {
    console.log('Invalid input request', error);
    return;
  }

  const { body: { daily: { data: [ today ] = [] } = {} } = {} } = response;
});
