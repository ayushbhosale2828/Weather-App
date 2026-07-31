const apiKey = "63b056a863800877225fbfeb6666658a";

// Elements
const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const weather = document.getElementById("weather");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const themeBtn = document.getElementById("themeBtn");
const locationBtn = document.getElementById("locationBtn");

// Date
const date = new Date();
document.getElementById("date").innerHTML = date.toDateString();

// Theme Toggle
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️";
    } else {
        themeBtn.innerHTML = "🌙";
    }
});

// Search Button
searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value.trim());
});

// Enter Key
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value.trim());
    }
});

// Weather Function
async function getWeather(city) {

    if (city === "") return;

    loading.style.display = "block";
    weather.style.display = "none";
    error.style.display = "none";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerHTML =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").innerHTML =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("condition").innerHTML =
            data.weather[0].main;

        document.getElementById("humidity").innerHTML =
            `${data.main.humidity}%`;

        document.getElementById("wind").innerHTML =
            `${data.wind.speed} km/h`;

        document.getElementById("feelsLike").innerHTML =
            `${Math.round(data.main.feels_like)}°C`;

        document.getElementById("sunrise").innerHTML =
            new Date(data.sys.sunrise * 1000).toLocaleTimeString();

        document.getElementById("sunset").innerHTML =
            new Date(data.sys.sunset * 1000).toLocaleTimeString();

        // Weather Icon
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        loading.style.display = "none";
        weather.style.display = "block";

    } catch (err) {

        loading.style.display = "none";
        error.style.display = "block";

    }
}

// Current Location
locationBtn.addEventListener("click", () => {

    navigator.geolocation.getCurrentPosition(async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        loading.style.display = "block";
        weather.style.display = "none";
        error.style.display = "none";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
        );

        const data = await response.json();

        document.getElementById("cityName").innerHTML =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").innerHTML =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("condition").innerHTML =
            data.weather[0].main;

        document.getElementById("humidity").innerHTML =
            `${data.main.humidity}%`;

        document.getElementById("wind").innerHTML =
            `${data.wind.speed} km/h`;

        document.getElementById("feelsLike").innerHTML =
            `${Math.round(data.main.feels_like)}°C`;

        document.getElementById("sunrise").innerHTML =
            new Date(data.sys.sunrise * 1000).toLocaleTimeString();

        document.getElementById("sunset").innerHTML =
            new Date(data.sys.sunset * 1000).toLocaleTimeString();

        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        loading.style.display = "none";
        weather.style.display = "block";

    });

});