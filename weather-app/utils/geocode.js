const request = require("request");
const tokens = require("../app-config/apiTokens");

const getUrl = address =>
  `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
    address
  )}.json?access_token=${tokens.mapbox_token}`;

const geocode = (address, callback) => {
  request({ url: getUrl(address), json: true }, (error, response) => {
    if (error) {
      callback(error, null);
      return;
    };
  
    const { body: { features: [result1] = [] } = {} } = response;
  
    if (!result1) {
      callback(null, 'No results');
      return;
    }
  
    const { center = [], place_name } = result1;
    
    callback(null, { coordinates: center.join(','), place_name } );
  });
};

module.exports = geocode;
