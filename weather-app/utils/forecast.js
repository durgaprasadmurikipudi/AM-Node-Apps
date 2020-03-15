const request = require("request");
const tokens = require("../app-config/apiTokens");

const getUrl = coordinates => `https://api.darksky.net/forecast/${tokens.darksky_token}/${coordinates}?units=si`;

const forecast = (coordinates, callback) => {
  request({ url: getUrl(coordinates), json:true }, (reqError, response) => {
    if(reqError) {
      callback('Error while making the request', undefined);
      return;
    };
  
    const { body: { error } = {} } = response;
  
    if(error) {
      callback(error + ', Invalid input request', null);
      return;
    }
  
    const { body: { daily: { data: [ today ] = [] } = {} } = {} } = response;
    callback(undefined, today);
  });
};

module.exports = forecast;
