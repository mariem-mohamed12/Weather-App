const searchIcon = document.querySelector(".icon");
const searchInput = document.querySelector("input");
const temprature = document.querySelector(".temp");
const myDescription = document.querySelector(".description");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const cardBody = document.querySelector(".card-body");

const apiKey = "31a59e34ab210fd23b1238a9a1d498aa";

searchIcon.addEventListener("click", function () {
  let text = searchInput.value;
  getWeather(text);
});

async function getWeather(country) {
  let res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${country}&appid=${apiKey}`
  );
  if (res.ok) {
    let data = await res.json();
    cardBody.classList.remove("d-none")
    console.log(data);
    display(data);
  }
}

function display(data) {
  temprature.innerHTML = `${Math.round(data.main.temp - 273.15)}<sup>o</sup>c`;
  myDescription.innerHTML = `${data.weather[0].description}`;
  humidity.innerHTML = `${data.main.humidity}%`;
  wind.innerHTML = `${data.wind.speed}KM/H`;
}
