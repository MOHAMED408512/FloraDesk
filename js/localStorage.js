export function savePlantsFromLS(plants){
    //  save plants from plants.json
    localStorage.setItem("plants" , JSON.stringify(plants))
}



// get the saved plants or null if there is nothing saved

export function getSavedPlantsFromLS(){
    const savedPlants = localStorage.getItem("plants")


if ( savedPlants === null) {
return null
}
else {
    return JSON.parse(savedPlants)
}
}



// save the weather of the selected city in local stoarge

export function saveWeatherCity(city){
    localStorage.setItem("city" , city)

}


// get the last city (or null if nothing saved)
export function getSavedLastSelectedWeatherCity() {
    return localStorage.getItem("city")
}

