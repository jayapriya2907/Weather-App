
const API_KEY = "f1ff015d14fbcf074ad083215f3c237e";

async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();
    const error = document.getElementById("error");

    if (city === "") {
        error.innerText = "Please enter a city name!";
        return;
    }

    error.innerText = "Loading...";

    try {

        // Fetch weather information
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found!");
        }

        // Convert response into JSON
        const data = await response.json();

        // Display city name
        document.getElementById("city").innerText =
            data.name;

        document.getElementById("country").innerText =
            data.sys.country;

        // Display temperature
        document.getElementById("temperature").innerText =
            Math.round(data.main.temp) + "°C";

        // Display weather condition
        document.getElementById("condition").innerText =
            data.weather[0].description;

        // Display humidity
        document.getElementById("humidity").innerText =
            data.main.humidity + "%";

        // Display wind speed
        document.getElementById("wind").innerText =
            data.wind.speed + " m/s";

        // Display weather icon
        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        error.innerText = "";

    }

    catch (err) {
        error.innerText = err.message;
    }
}

// Search using Enter key
document.getElementById("cityInput")
.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});
