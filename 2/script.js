data1 = {
    "Ahemdabad" : '37',
    "Bangalore" : '30',
    "Chennai" : '35',
    "Surat" : '36', 
}

console.log(document.getElementById('getCity'));

KEY='a17b21eeeb864e86a2371152253006'
// `http://api.weatherapi.com/v1/current.json?key=${KEY}&q=city`

document.getElementById('getWeather').addEventListener('click', async () => {
    const city = document.getElementById('getCity').value;
    if (city) {
        try {
            const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${KEY}&q=${city}`);
            const data = await response.json();
            console.log(data);
            document.getElementById('displayWeather').innerText = `The temperature in ${city} is ${data.current.temp_c}°C`;
            
        } catch (error) {
            document.getElementById('displayWeather').innerText = 'Please enter a correct  city name';
        }
        // for( const key in data1) {
        //     if (key.toLowerCase() === city.toLowerCase()) {
        //         document.getElementById('displayWeather').innerText = `The temperature in ${key} is ${data[key]}°C`;
        //         return;
        //     }
        // }
    
    } else {
        document.getElementById('displayWeather').innerText = 'Please enter a city name';
    }
})