// 1. Grab the elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherResult = document.getElementById('weather-result');
const errorMessage = document.getElementById('error-message');

const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const windSpeed = document.getElementById('wind-speed');

// 2. The function that fetches weather data
async function getWeather(city) {
    try {
        // STEP A: Convert the city name to Latitude and Longitude using Geocoding API
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
        const geoData = await geoResponse.json();

        // Handle error if city is not found
        if (!geoData.results || geoData.results.length === 0) {
            showError();
            return;
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;
        const exactName = geoData.results[0].name;
        const country = geoData.results[0].country;

        // STEP B: Fetch the weather using the Latitude and Longitude
        const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        const weatherData = await weatherResponse.json();

        // STEP C: Display the data on the screen
        displayWeather(exactName, country, weatherData.current_weather);

    } catch (error) {
        console.error("Error fetching data:", error);
        showError();
    }
}

// 3. Function to update the UI
function displayWeather(city, country, weather) {
    // Hide error message, show weather result
    errorMessage.classList.add('hidden');
    weatherResult.classList.remove('hidden');

    // Update the text inside the HTML
    cityName.innerText = `${city}, ${country}`;
    temperature.innerText = `${weather.temperature}°C`;
    
    // Map the WMO weather codes to simple text (Open-Meteo uses codes instead of text)
    const weatherCodes = {
        0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
        45: "Fog", 48: "Depositing rime fog",
        51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
        61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
        71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow",
        95: "Thunderstorm"
    };
    
    // If the code is not in the list, just say "Unknown"
    description.innerText = weatherCodes[weather.weathercode] || "Unknown";
    
    windSpeed.innerText = `Wind Speed: ${weather.windspeed} km/h`;
}

// 4. Function to show error
function showError() {
    weatherResult.classList.add('hidden');
    errorMessage.classList.remove('hidden');
}

// 5. Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city !== "") {
        getWeather(city);
    }
});

// Allow pressing "Enter" to search
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city !== "") {
            getWeather(city);
        }
    }
});