async function getweather() {
    let city = document.getElementById("getcityname").value;
    
    if (city === "") {
        document.getElementById("result").innerHTML = "Please enter a city name";
        return;
    }

    
    let apiKey = "fe568f27865745da8df143158250712"; 
    let url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    let response = await fetch(url);
    
    if (!response.ok) {
        document.getElementById("result").innerHTML = "City not found or API Error 😢";
        return;
    }

    let data = await response.json();
    document.getElementById("result").innerHTML = `
        <h2>${data.location.name}, ${data.location.country}</h2>
        <p>🌡 Temperature: ${data.current.temp_c}°C</p>
        <p>🌥 Condition: ${data.current.condition.text}</p>
        <p>💨 Wind Speed: ${data.current.wind_kph} kph</p>
    `;
}