const weatherForm = document.querySelector('form');
const summary = document.getElementById('summary');
const rainProb = document.getElementById('rainProb');
const tempRange = document.getElementById('tempRange');
const search_location = document.getElementById('search_location');
const resultsDiv = document.getElementById('results');

resultsDiv.style.display = 'none';

if(weatherForm) {
  weatherForm.addEventListener('submit', event => {
    event.preventDefault();

    const input = document.querySelector('input');
    const location = input.value;

    if(location.trim()) {
      fetch('/weather?address=' + location).then( response => {
        response.json().then ( data => {
          if(data.error) {
            console.error('Error occured', data.error);
            return;
          }
          const { summary: weather_status, rainProbability, temparatureRange, requestedData: { place_name}} = data;
          summary.textContent = weather_status;
          rainProb.textContent = rainProbability;
          tempRange.textContent = temparatureRange;
          search_location.textContent = place_name;

          resultsDiv.style.display = 'block';
          console.log(data, summary);
        });
      });
    }

  });
}
else {
  console.log('No form detected! :(')
}