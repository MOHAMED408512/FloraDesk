export function savePlants(plants){
    //  save plants from plants.json
    localStorage.setItem("plants" , JSON.stringify(plants))
}



// get the saved plants or null if there is nothing saved)

export function getSavedPlants(){
    const savedPlants = localStorage.getItem("plants")


if ( savedPlants === null) {
return null
}
else {
    return JSON.parse(savedPlants)
}
}

