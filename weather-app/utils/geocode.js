const request = require("request");
const tokens = require("../app-config/apiTokens");

const getUrl = address =>
  `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
    address
  )}.json?access_token=${tokens.mapbox_token}`;

const geocode = (address, callback) => {
  request({ url: getUrl(address), json: true }, (error, response) => {
    if (error) {
      callback(error, undefined);
      return;
    };

    const { body: { features: [result1] = [] } = {} } = response;
  
    if (!result1) {
      callback('No results', null);
      return;
    }
  
    const { center = [], place_name } = result1;
    
    // We are reversing the coordinates becuase latitutee comes at position 1 and longitude comes at position 0.
    // But the params for forecast are latitude first and longitude last, so reversing.
    callback(null, { coordinates: center.reverse().join(','), place_name } );
  });
};

module.exports = geocode;
