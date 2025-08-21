const apiKey = "8a6cf82c08c0337bd73da5f7231cf1c9"; // Replace with your OpenWeatherMap API key
const weatherResult = document.getElementById("weatherResult");

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    weatherResult.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherResult.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}

function displayWeather(data) {
  const { name } = data;
  const { temp, humidity } = data.main;
  const { description, icon, main } = data.weather[0];
  const { speed } = data.wind;

  // Set background depending on weather condition
  changeBackground(main);

  weatherResult.innerHTML = `
    <h2>${name}</h2>
    <div class="weather-icon"> <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}"> </div>
    <p><b>Temperature:</b> ${temp} °C</p>
    <p><b>Condition:</b> ${description}</p>
    <p><b>Humidity:</b> ${humidity}%</p>
    <p><b>Wind Speed:</b> ${speed} m/s</p>
  `;
}

function changeBackground(condition) {
  let body = document.body;

  switch (condition.toLowerCase()) {
    case "clear":
      body.style.background = "linear-gradient(120deg, #f6d365, #fda085)";
      break;
    case "clouds":
      body.style.background = "linear-gradient(120deg, #bdc3c7, #2c3e50)";
      break;
    case "rain":
      body.style.background = "linear-gradient(120deg, #00c6ff, #0072ff)";
      break;
    case "snow":
      body.style.background = "linear-gradient(120deg, #e0eafc, #cfdef3)";
      break;
    default:
      body.style.background = "linear-gradient(120deg, #89f7fe, #66a6ff)";
  }
}
