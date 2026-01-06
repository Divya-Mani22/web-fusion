const apiKey = "b03a640e5ef6980o4da35b006t5f2942";
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const loadingElement = document.getElementById("loading");
const errorElement = document.getElementById("error");
const weatherInfoElement = document.getElementById("weather-info");

const fetchWeatherData = async (query) => {
    const url = `https://api.shecodes.io/weather/v1/current?query=${query}&key=${apiKey}`;
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        throw new Error("City not found");
    }
};

const fetchForecastData = async (city) => {
    const url = `https://api.shecodes.io/weather/v1/forecast?query=${city}&key=${apiKey}&units=metric`;
    const response = await axios.get(url);
    return response.data.daily;
};

const displayWeather = (data) => {
    const cityName = document.getElementById("city-name");
    const currentDate = document.getElementById("current-date");
    const currentTemp = document.getElementById("current-temp");
    const tempIcon = document.getElementById("temp-icon");
    const weatherDescription = document.getElementById("weather-description");
    const windSpeed = document.getElementById("wind-speed");
    const humidity = document.getElementById("humidity");
    const forecastContainer = document.getElementById("forecast-container");

    cityName.textContent = `${data.city}, ${data.country}`;
    currentDate.textContent = new Date().toLocaleDateString();
    currentTemp.textContent = Math.round(data.temperature.current);
    tempIcon.src = data.condition.icon_url;
    weatherDescription.textContent = data.condition.description;
    windSpeed.textContent = data.wind.speed;
    humidity.textContent = data.temperature.humidity;

    fetchForecastData(data.city).then(forecastData => {
        forecastContainer.innerHTML = "";
        forecastData.slice(0, 5).forEach(day => {
            const dayElement = document.createElement("div");
            dayElement.classList.add("day");
            dayElement.innerHTML = `
                <p>${formatDay(day.time)}</p>
                <img src="${day.condition.icon_url}" alt="${day.condition.description}" />
                <p>${Math.round(day.temperature.minimum)}°/${Math.round(day.temperature.maximum)}°</p>
            `;
            forecastContainer.appendChild(dayElement);
        });
    });
};

const formatDay = (dateString) => {
    const date = new Date(dateString * 1000);
    return date.toLocaleDateString("en-US", { weekday: "short" });
};

const handleSearch = async () => {
    const query = cityInput.value;
    if (!query) return;

    loadingElement.style.display = "block";
    errorElement.style.display = "none";
    weatherInfoElement.style.display = "none";

    try {
        const weatherData = await fetchWeatherData(query);
        displayWeather(weatherData);
        weatherInfoElement.style.display = "block";
    } catch (error) {
        errorElement.style.display = "block";
    } finally {
        loadingElement.style.display = "none";
    }
};

searchButton.addEventListener("click", handleSearch);
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        handleSearch();
    }
});

// Fetch default weather data for a city
const fetchDefaultWeather = async () => {
    const defaultCity = "Rabat";
    const weatherData = await fetchWeatherData(defaultCity);
    displayWeather(weatherData);
};

fetchDefaultWeather();
