const geocode = require('./utils/geocode');
const forecast = require('./utils/forecast');

const address = process.argv[2];
console.log(address)
if(!address || !address.length) {
  console.log('address is required');
  return;
}

geocode(address, (error, data) => {
  if(error) {
    console.log(error);
    return;
  }

  if(!data.coordinates.length) {
    console.log('No data');
    return;
  }

  forecast(data.coordinates, (error, forecastData) => {
    if(error) {
      console.log('error in forecase', error);
      return;
    }

    console.log('Forecast Data');
    console.log(data.place_name);
    console.log(forecastData.summary, 'Temparature:' + forecastData.temperatureMax )
  })
});



