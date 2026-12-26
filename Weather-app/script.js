// Do not commit API keys. Regenerate this key in the WeatherAPI dashboard and keep it out of source control.
const API_KEY = "PASTE_YOUR_WEATHERAPI_KEY_HERE"; // Insert your WeatherAPI.com key here

let currentCity = "London";

// UI Elements
const cityInput = document.querySelector("#city-input");
const displayCity = document.querySelector("#display-city");
const displayDate = document.querySelector("#display-date");
const mainTemp = document.querySelector("#main-temp");
const mainStatus = document.querySelector("#main-status");
const mainIcon = document.querySelector("#main-icon");
const hourlyTimeline = document.querySelector("#hourly-timeline");
const weeklyForecast = document.querySelector("#weekly-forecast");

async function fetchWeatherData(city) {
    if (!API_KEY) return console.warn("Missing API Key");

    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7&aqi=no`
        );
        if (!response.ok) throw new Error("City not found");
        
        const data = await response.json();
        updateWebUI(data);
    } catch (err) {
        console.error(err);
    }
}

function updateWebUI(data) {
    const { current, location, forecast } = data;

    // Update Header
    displayCity.innerText = `${location.name}, ${location.country}`;
    const dateObj = new Date();
    displayDate.innerText = dateObj.toLocaleDateString('en-GB', { 
        weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' 
    });

    // Update Hero
    mainTemp.innerText = `${Math.round(current.temp_c)}°`;
    mainStatus.innerText = current.condition.text;
    mainIcon.src = current.condition.icon;

    // Update Stats
    document.querySelector("#feels-val").innerText = `${Math.round(current.feelslike_c)}°`;
    document.querySelector("#wind-val").innerText = `${current.wind_kph} km/h`;
    document.querySelector("#uv-val").innerText = current.uv;
    document.querySelector("#humidity-val").innerText = `${current.humidity}%`;
    document.querySelector("#vis-val").innerText = `${current.vis_km} km`;
    document.querySelector("#press-val").innerText = `${current.pressure_mb} hPa`;

    // Render Hourly
    renderHourly(forecast.forecastday[0].hour);
    // Render Weekly
    renderWeekly(forecast.forecastday);
}

function renderHourly(hours) {
    hourlyTimeline.innerHTML = "";
    // Show 6 specific intervals for a clean look
    [6, 10, 14, 18, 22].forEach(idx => {
        const h = hours[idx];
        const time = h.time.split(" ")[1];
        hourlyTimeline.innerHTML += `
            <div class="t-item" style="text-align:center">
                <p style="color:var(--text-secondary); font-size:0.8rem">${time}</p>
                <img src="${h.condition.icon}" style="width:40px">
                <p style="font-weight:700">${Math.round(h.temp_c)}°</p>
            </div>
        `;
    });
}

function renderWeekly(days) {
    weeklyForecast.innerHTML = "";
    days.forEach(day => {
        const dName = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' });
        weeklyForecast.innerHTML += `
            <div class="forecast-item">
                <span style="width:50px">${dName}</span>
                <div style="display:flex; align-items:center; gap:10px">
                    <img src="${day.day.condition.icon}" style="width:30px">
                    <span style="font-size:0.85rem; color:var(--text-secondary)">${day.day.condition.text}</span>
                </div>
                <strong>${Math.round(day.day.maxtemp_c)}° / ${Math.round(day.day.mintemp_c)}°</strong>
            </div>
        `;
    });
}

// Events
cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        fetchWeatherData(cityInput.value);
        cityInput.value = "";
    }
});

fetchWeatherData(currentCity);