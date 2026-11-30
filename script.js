//http://api.weatherapi.com/v1/current.json?key=33fcdb1a872d4bd3a9b114458251812&q=kolkata&aqi=no

const temperatureField = document.querySelector(".temp");
const locationField = document.querySelector(".time-location p");
const dateandTimeField = document.querySelector(".time-location span");
const conditionField = document.querySelector(".condition span");
const weatherIcon = document.querySelector(".weather-icon img");
const searchField = document.querySelector(".Search_area");
const form = document.querySelector("form");


form.addEventListener("submit", searchForLocation);

let target = 'Lucknow';
const fetchResults = async (targetLocation) => {
  let url = `http://api.weatherapi.com/v1/current.json?key=33fcdb1a872d4bd3a9b114458251812&q=${targetLocation}&aqi=no`;
  const response = await fetch(url);
  const data = await response.json();
  console.log(data)
  let locationName = data.location.name;
  let time = data.location.localtime;
  let temp = data.current.temp_c;
  let condition = data.current.condition.text;
  let icon = data.current.condition.icon;

  updateDetails(temp, locationName, time, condition, icon)

}

function updateDetails(temp, locationName, time, condition, icon) {
  let spiltDate = time.split(' ')[0];
  let spiltTime = time.split(' ')[1];
  let currentDay = getDayName(new Date(spiltDate).getDay());


  temperatureField.innerText = temp;
  locationField.innerText = locationName;
  dateandTimeField.innerText = `${spiltTime} - ${currentDay} - ${spiltDate}`;

  conditionField.innerText = condition;
  weatherIcon.src = icon;
}

function searchForLocation(e) {
  e.preventDefault();
  target = searchField.value;
  fetchResults(target);
}
fetchResults(target)

function getDayName(number) {
  switch (number) {
    case 0: return "Sunday";
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
  }
}