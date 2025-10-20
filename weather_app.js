const weatherForm = document.querySelector(".weatherform");
const cityInput   = document.querySelector(".cityinput");
const card        = document.querySelector(".card");
const apiKey      = "b63c089809279606c05537d0cc0c99ef";  // ← your real API key

weatherForm.addEventListener("submit", async event => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    try {
      const weatherData = await getWeatherData(city);
      displayWeatherInfo(weatherData);
    } catch (error) {
      console.error(error);
      displayError(error.message || error);
    }
  } else {
    displayError("Please enter a city");
  }
});

async function getWeatherData(city) {
  // Using current weather endpoint (free plan)
  const apiUrl   = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
  const response = await fetch(apiUrl);
  if (!response.ok) {
    throw new Error("Could not fetch the data");
  }
  const data = await response.json();
  return data;
}

function displayWeatherInfo(data) {
  const {
    name: city,
    main: { temp, humidity },
    weather: [{ description, id }]
  } = data;

  card.textContent   = "";
  card.style.display = "flex";

  const cityDisplay     = document.createElement("h1");
  const tempDisplay     = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descDisplay     = document.createElement("p");
  const emojiDisplay    = document.createElement("p");

  cityDisplay.textContent     = city;
  tempDisplay.textContent     = `Temperature: ${temp.toFixed(1)} °C`;
  humidityDisplay.textContent = `Humidity: ${humidity}%`;
  descDisplay.textContent     = description;
  emojiDisplay.textContent    = getWeatherEmoji(id);

  cityDisplay.classList.add("cityDisplay");
  tempDisplay.classList.add("tempDisplay");
  humidityDisplay.classList.add("humidityDisplay");
  descDisplay.classList.add("descDisplay");
  emojiDisplay.classList.add("emojiDisplay");

  card.append(cityDisplay, tempDisplay, humidityDisplay, descDisplay, emojiDisplay);
}

function getWeatherEmoji(weatherId) {
  switch (true) {
    case (weatherId >= 200 && weatherId < 300): return "⛈️";
    case (weatherId >= 300 && weatherId < 400): return "☔";
    case (weatherId >= 500 && weatherId < 600): return "🌧️";
    case (weatherId >= 600 && weatherId < 700): return "❄️";
    case (weatherId >= 700 && weatherId < 800): return "⛅";
    case (weatherId === 800):                 return "🌞";
    case (weatherId > 800 && weatherId < 900): return "☁️";
    default:                                  return "❓";
  }
}

function displayError(message) {
  const errorDisplay = document.createElement("p");
  errorDisplay.textContent = message;
  errorDisplay.classList.add("errorDisplay");
  card.textContent   = "";
  card.style.display = "flex";
  card.appendChild(errorDisplay);
}
