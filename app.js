const apiKey = "6b0505da6d9c69e96a16ae6247176888";

const input = document.getElementById("cityInput");
const btn = document.getElementById("searchBtn");

const weatherBox = document.getElementById("weatherBox");
const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const errorMsg = document.getElementById("errorMsg");

btn.addEventListener("click", () => {
    const city = input.value.trim();
    if (city === "") return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.cod === "404") {
                weatherBox.classList.add("hidden");
                errorMsg.classList.remove("hidden");
                return;
            }

            errorMsg.classList.add("hidden");
            weatherBox.classList.remove("hidden");

            cityName.textContent = `${data.name}, ${data.sys.country}`;
            temperature.textContent = `🌡️ Temperatura: ${data.main.temp}°C`;
            description.textContent = `☁️ Clima: ${data.weather[0].description}`;
            humidity.textContent = `💧 Humedad: ${data.main.humidity}%`;

            const iconCode = data.weather[0].icon;
            weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        })
        .catch(() => {
            weatherBox.classList.add("hidden");
            errorMsg.classList.remove("hidden");
        });
});