export async function getPlantsFromJson () {
    const response = await fetch ("./data/plants.json")

if (!response.ok) {
    return null
}

const data = await response.json()
return data.plants
}


// api weather



export async function getWeather (city){
        // finding the coordinates of the city
const urlCities = "https://geocoding-api.open-meteo.com/v1/search?name=" + city
 const responseCities =await fetch(urlCities)
const dataCities = await responseCities.json()

    // the city doesn't exist in openmeteo
    if (!dataCities.results) {
return null
}
    const latitude = dataCities.results[0].latitude
    const longitude = dataCities.results[0].longitude



    //  9lb the weather at these coordinates
    const urlWeather = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,wind_speed_10m,precipitation"
    const responseWeather = await fetch(urlWeather)
    const dataWeather = await responseWeather.json()

    return await dataWeather.current
}



