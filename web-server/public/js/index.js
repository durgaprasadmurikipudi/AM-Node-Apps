const weatherForm = document.querySelector('form');

if(weatherForm) {
  weatherForm.addEventListener('submit', event => {
    event.preventDefault();

    const input = document.querySelector('input');
    const location = input.value;

    if(location.trim()) {
      fetch('http://localhost:3000/weather?address=' + location).then( response => {
        response.json().then ( data => {
          if(data.error) {
            console.error('Error occured', data.error);
            return;
          }

          console.log(data);
        });
      });
    }

  });
}
else {
  console.log('No form detected! :(')
}