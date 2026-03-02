const express = require("express")
const request = require("request")

const app = express()
app.use(express.json())
app.use(express.static("public"))

app.set("view engine", "hbs")

app.get("/", (req, res) => {
  res.render("index")
})

app.get("/weather", (req, res) => {
  const city = req.query.city
  if (!city) {
    return res.status(400).json({ error: "City name is required" })
  }
  const url = `https://api.weatherapi.com/v1/current.json?key=2588eb89eb2547a1817235724262302&q=${city}`

  request({ url, json: true }, (error, response, body) => {
    if (error) {
      console.error("Request error:", error)
      res.status(500).json({ error: "Error fetching weather data" })
    } else if (body.error) {
      console.error("API error:", body.error)
      res.status(400).json({ error: body.error.message || "City not found" })
    } else {
      res.json({
        country: body.location.name,
        lat: body.location.lat,
        lon: body.location.lon,
        temp_c: body.current.temp_c,
      })
    }
  })
})

const port = process.env.PORT || 3000

app.listen(port, () => {
  console.log(`Running Successfully on port ${port}`)
})
