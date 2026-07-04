const apiKey = "15441a22117d19fb009b29bf57cc6873";

function getWeather() {
  const city = document.getElementById("city").value.trim();
  const result = document.getElementById("result");

  if (!city) {
    result.style.display = "block";
    result.innerHTML = "⚠️ Please enter a city name!";
    return;
  }

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  )
    .then((response) => response.json())
    .then((data) => {
      result.style.display = "block";

      if (data.cod === 200) {
        const icon = data.weather[0].icon;

        result.innerHTML = `
              <h3>${data.name} 🌍</h3>
              <img class="weather-icon" src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
              🌡 Temperature: <b>${Math.round(data.main.temp)}°C</b><br>
              💧 Humidity: <b>${data.main.humidity}%</b><br>
              ⛅ Condition: <b>${data.weather[0].main}</b>
            `;
      } else {
        result.innerHTML = "❌ City not found!";
      }
    })
    .catch(() => {
      result.style.display = "block";
      result.innerHTML = "⚠️ Unable to fetch weather data. Try again!";
    });
}
