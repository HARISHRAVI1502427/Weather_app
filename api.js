let temp = document.querySelector(".temp");
let weather = document.querySelector(".weather");
let cityname = document.querySelector(".city");
let hum=document.querySelector(".hum");
const apiKey = "e99d20a3d40030f86fabec81ad0cc83b";

async function getWeather() {

  // Get value from input
  let value = document.querySelector("input").value;

  try {
    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${value}&appid=${apiKey}&units=metric`
    );
    let data = await response.json();

    cityname.textContent = "City: " + data.name;
    temp.textContent = "Temperature: " + data.main.temp;
    weather.textContent = "Weather: " + data.weather[0].description;
    hum.textContent="Humidity:"+data.main.humidity;
    console.log(data);
    

  } catch (error) {
    console.error(error);
  }
}
