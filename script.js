document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;
  const searchBtn = document.querySelector(".search-button");
  const searchBox = document.querySelector(".search-box");

  const cityEl = document.querySelector(".city");
  const dateEl = document.querySelector(".date");
  const tempEl = document.querySelector(".temp span");
  const weatherEl = document.querySelector(".weather");
  const humidityEl = document.querySelector(".humidity");
  const windEl = document.querySelector(".wind");

  // Theme toggle
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const icon = themeToggle.querySelector("i");
    if (body.classList.contains("dark-mode")) {
      icon.classList.replace("fa-moon", "fa-sun");
      localStorage.setItem("theme", "dark");
    } else {
      icon.classList.replace("fa-sun", "fa-moon");
      localStorage.setItem("theme", "light");
    }
  });

  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    themeToggle.querySelector("i").classList.replace("fa-moon", "fa-sun");
  }

  function getWeatherEmoji(description, temp) {
    const desc = description.toLowerCase();
    if (temp <= 5) return "🥶";
    if (desc.includes("rain") || desc.includes("drizzle")) return "💧";
    if (desc.includes("snow")) return "❄️";
    if (temp >= 30) return "🥵";
    if (desc.includes("cloud")) return "☁️";
    if (desc.includes("clear")) return "☀️";
    return "🌡️";
  }

  function fetchWeather(city) {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=03a094de2fbed757402784c8ab602833`
    )
      .then((response) => response.json())
      .then((data) => displayWeather(data))
      .catch(() => alert("City not found"));
  }

  function fetchWeatherByCoords(lat, lon) {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=03a094de2fbed757402784c8ab602833`
    )
      .then((response) => response.json())
      .then((data) => displayWeather(data))
      .catch(() => alert("Unable to fetch location weather"));
  }

  function displayWeather(data) {
    cityEl.textContent = data.name;
    tempEl.textContent = Math.round(data.main.temp);
    const emoji = getWeatherEmoji(data.weather[0].description, data.main.temp);
    weatherEl.textContent = `${emoji} Climate conditions: ${data.weather[0].description}`;
    humidityEl.textContent = `${data.main.humidity}%`;
    windEl.textContent = `${data.wind.speed} km/h`;

    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    dateEl.textContent = new Date().toLocaleDateString("en-US", options);
  }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeatherByCoords(
          position.coords.latitude,
          position.coords.longitude
        );
      },
      () => {
        console.log("Location access denied");
      }
    );
  }

  searchBtn.addEventListener("click", () => {
    if (searchBox.value.trim()) fetchWeather(searchBox.value.trim());
  });

  searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && searchBox.value.trim()) {
      fetchWeather(searchBox.value.trim());
    }
  });
});
