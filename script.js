const apiKey = "368fb1304f90df9bec851ae346a6e94e"

const cityInput = document.getElementById("cityInput")
const suggestions = document.getElementById("suggestions")
const searchBtn = document.getElementById("searchBtn")



// ENTER để tìm
cityInput.addEventListener("keypress", function(e){

if(e.key === "Enter"){

getWeather()

}

})



// gợi ý thành phố
cityInput.addEventListener("input", async function(){

const query = cityInput.value.trim()

if(query.length < 2){

suggestions.innerHTML = ""

return

}

try{

const url =
`https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`

const response = await fetch(url)

const data = await response.json()

suggestions.innerHTML = ""

data.forEach(city => {

const div = document.createElement("div")

div.classList.add("suggestion")

div.innerText = `${city.name}, ${city.country}`

div.onclick = () => {

cityInput.value = city.name

suggestions.innerHTML = ""

getWeather()

}

suggestions.appendChild(div)

})

}catch(error){

console.log(error)

}

})



// nút tìm kiếm
searchBtn.addEventListener("click", getWeather)



// lấy thời tiết
async function getWeather(){

const city = cityInput.value.trim()

if(city === "") return

try{

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=vi`

const response = await fetch(url)

const data = await response.json()

if(data.cod !== 200){

alert("Không tìm thấy thành phố")

return

}

document.getElementById("city").innerText = data.name

document.getElementById("temp").innerText =
"Nhiệt độ: " + data.main.temp + "°C"

document.getElementById("desc").innerText =
data.weather[0].description

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`

}catch(error){

console.log(error)

}

}