// API Configuration
const API_KEY = "f6280ebff8d7888aa7a4a2a572cb086dz";

// Get DOM elements
const cityInput = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');

// Weather icons
const weatherIcons = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Fog': '🌫️'
};

// Main function to get weather
async function getWeather(cityName) {
    if (!cityName) {
        weatherResult.innerHTML = '<p>Please enter a city name</p>';
        return;
    }

    // Show loading
    weatherResult.innerHTML = '<p class="loading pulse">Loading weather data...</p>';

    try {
        // Try to fetch weather data
        const weatherData = await fetchWeatherData(cityName);
        
        if (weatherData) {
            displayWeather(weatherData);
        } else {
            throw new Error('Weather data not available');
        }
    } catch (error) {
        console.log('API failed, showing demo data');
        showDemoData(cityName);
    }
}

// Fetch weather data from API
async function fetchWeatherData(cityName) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        
        if (response.ok) {
            const data = await response.json();
            return data;
        }
        throw new Error('API request failed');
    } catch (error) {
        console.log('Direct API failed:', error);
        return null;
    }
}

// Display weather data
function displayWeather(data) {
    const icon = weatherIcons[data.weather[0].main] || '🌤️';
    
    weatherResult.innerHTML = `
        <div class="weather-info">
            <div class="city-name">${data.name}, ${data.sys.country}</div>
            <div class="temperature">${icon} ${Math.round(data.main.temp)}°C</div>
            <div class="description">${data.weather[0].description}</div>
            
            <div class="weather-details">
                <div class="detail-item">
                    <div class="detail-label">Feels Like</div>
                    <div class="detail-value">${Math.round(data.main.feels_like)}°C</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Humidity</div>
                    <div class="detail-value">${data.main.humidity}%</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Wind Speed</div>
                    <div class="detail-value">${data.wind.speed} m/s</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Pressure</div>
                    <div class="detail-value">${data.main.pressure} hPa</div>
                </div>
            </div>
        </div>
    `;
}

// Show demo data when API fails
function showDemoData(cityName) {
    const conditions = ['Clear', 'Clouds', 'Rain'];
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
    const icon = weatherIcons[randomCondition];
    
    const demoData = {
        name: cityName.charAt(0).toUpperCase() + cityName.slice(1),
        sys: { country: "DEMO" },
        main: {
            temp: Math.floor(Math.random() * 25) + 10,
            feels_like: Math.floor(Math.random() * 25) + 12,
            humidity: Math.floor(Math.random() * 40) + 40,
            pressure: Math.floor(Math.random() * 100) + 1000
        },
        weather: [{
            main: randomCondition,
            description: `demo ${randomCondition.toLowerCase()}`
        }],
        wind: {
            speed: (Math.random() * 8 + 2).toFixed(1)
        }
    };

    weatherResult.innerHTML = `
        <div class="weather-info">
            <div style="background: rgba(255, 193, 7, 0.2); padding: 10px; border-radius: 10px; margin-bottom: 15px; font-size: 12px; color: #856404;">
                ⚠️ Demo Mode: Showing sample data
            </div>
            <div class="city-name">${demoData.name}, ${demoData.sys.country}</div>
            <div class="temperature">${icon} ${Math.round(demoData.main.temp)}°C</div>
            <div class="description">${demoData.weather[0].description}</div>
            
            <div class="weather-details">
                <div class="detail-item">
                    <div class="detail-label">Feels Like</div>
                    <div class="detail-value">${Math.round(demoData.main.feels_like)}°C</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Humidity</div>
                    <div class="detail-value">${demoData.main.humidity}%</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Wind Speed</div>
                    <div class="detail-value">${demoData.wind.speed} m/s</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Pressure</div>
                    <div class="detail-value">${demoData.main.pressure} hPa</div>
                </div>
            </div>
        </div>
    `;
}

// Function for quick city buttons
function searchWeather(cityName) {
  console.log("city btton clicked:",cityName);
  const cityInput= document.getElementById("cityInput");
    cityInput.value = cityName;
    getWeather(cityName);
}

// Event listeners
cityInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeather(city);
        }
    }
});

cityInput.addEventListener('input', function() {
    const city = cityInput.value.trim();
    if (city.length > 2) {
        // Wait 1 second after user stops typing
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            getWeather(city);
        }, 1000);
    }
});

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('Weather App loaded successfully');
});