const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const message = document.getElementById("message");
const card = document.getElementById("card");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (!city) {
        message.textContent = "Please enter a city name.";
        return;
    }

    message.textContent = "Loading...";
    card.classList.add("hidden");

    try {
        // Step 1: city name -> latitude/longitude
        const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            message.textContent = "City not found. Try another name.";
            return;
        }

        const { name, country, latitude, longitude } = geoData.results[0];

        // Step 2: latitude/longitude -> current weather
        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherRes.json();
        const { temperature, windspeed } = weatherData.current_weather;

        // Step 3: show on page
        document.getElementById("place").textContent = `${name}, ${country}`;
        document.getElementById("temp").textContent = temperature;
        document.getElementById("wind").textContent = windspeed;
        document.getElementById("coords").textContent =
            `Lat ${latitude.toFixed(2)}, Lon ${longitude.toFixed(2)}`;

        message.textContent = "";
        card.classList.remove("hidden");
    } catch (err) {
        message.textContent = "Something went wrong. Check your internet and try again.";
    }
});