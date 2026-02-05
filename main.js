const apiKey = "22b48b12380d4468b59203650260302"; // hubi inuu sax yahay

// Search triggered by Popular City click or Search Box
function searchCity(cityName) {
  if (cityName) {
    document.getElementById("cityInput").value = cityName;
    getWeather();
  }
}

function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    alert("Enter city name");
    return;
  }

  fetchWeather(city);
}

// Separate fetch logic for reusability
function fetchWeather(query) {
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${query}`;

  // Show loading state could go here

  fetch(url)
    .then(res => res.json())
    .then(data => {
      console.log(data); // 🔍 DEBUG

      if (data.error) {
        alert(data.error.message);
        return;
      }

      updateUI(data);
    })
    .catch(() => {
      alert("Network error. Please try again.");
    });
}

function getDeviceLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      // WeatherAPI accepts "lat,lon" as query
      fetchWeather(`${lat},${lon}`);
    }, error => {
      alert("Unable to retrieve location. Please search manually.");
    });
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

function updateUI(data) {
  document.getElementById("cityName").textContent = data.location.name + ", " + data.location.country;
  document.getElementById("temp").textContent = data.current.temp_c + " °C";
  document.getElementById("desc").textContent = data.current.condition.text;

  // Optional: Update icon if you had an image element
  // document.getElementById("icon").src = data.current.condition.icon;
}

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('nav-active');
    });
  }
});
