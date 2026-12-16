function refreshWeather(response) {
  let temparatureElement = document.querySelector("#temparature");
  temparatureElement.innerHTML = response.data.temparature.current;
  console.log(response.data);
}

function searchCity(city) {
  let apiKey = "4a0cd945635t2o82bd314ee4aa945fd0";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
  console.log(apiUrl);
}

function handleSearchSubmit(event) {
  event.preventDefault();
  let searchInput = document.querySelector("#search-form-input");
  let cityElement = document.querySelector("#city");
  cityElement.innerHTML = searchInput.value;
  searchCity(searchInput.value);
  axios.get(apiUrl).then(refreshWeather);
}

let searchFormElement = document.querySelector("#search-form");
searchFormElement.addEventListener("submit", handleSearchSubmit);
