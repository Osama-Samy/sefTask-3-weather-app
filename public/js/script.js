let form = document.querySelector("#weather-form")
let result = document.querySelector("#weather-result")
let country = document.querySelector("#country")
let lat = document.querySelector("#lat")
let lon = document.querySelector("#lon")
let temp_c = document.querySelector("#temp_c")
let error = document.querySelector("#error")

form.addEventListener("submit", (e) => {
  e.preventDefault()
  weatherFun()
})

let weatherFun = async () => {
  try {
    const address = document.querySelector("#city-input").value.trim()
    if (!address) {
      error.textContent = "Please enter a city name"
      return
    }

    const res = await fetch(`http://localhost:3000/weather?city=${address}`)
    const data = await res.json()

    if (!res.ok) {
      error.textContent = `${data.error || "Failed to fetch weather data"}`
      country.textContent = "Country: "
      lat.textContent = "Latitude: "
      lon.textContent = "Longitude: "
      temp_c.textContent = "Temperature: "
      return
    }

    country.textContent = `Country: ${data.country}`
    lat.textContent = `Latitude: ${data.lat}`
    lon.textContent = `Longitude: ${data.lon}`
    temp_c.textContent = `Temperature: ${data.temp_c}°C`
    error.textContent = ""
  } catch (err) {
    error.textContent = "Network error - please try again"
    console.error(err)
  }
}