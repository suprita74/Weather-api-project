function getWeather() {
    const location = document.getElementById('locationInput').value;
    const apiKey = 'daf9be72476744829ec160152250108';
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=no`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Location not found');
            }
            return response.json();
        })
        .then(data => {
            const temp = data.current.temp_c;
            const condition = data.current.condition.text;
            const city = data.location.name;
            const iconUrl = "https:" + data.current.condition.icon; // add "https:" prefix

            document.getElementById('weatherResult').innerHTML = `
        <h3>${city}</h3>
        <img src="${iconUrl}" alt="${condition}" />
        <p>${temp}&deg;C, ${condition}</p>
      `;
        })
        .catch(error => {
            document.getElementById('weatherResult').innerHTML =
                `Error: ${error.message}`;
        });
}
