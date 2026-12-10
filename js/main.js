import { getPlantsFromJson } from "./api.js";
import { showAllPlantsCards } from "./afficherCartes.js";
import { showKpis } from "./kpi.js";
import { checkInfoAjouterPlant } from "./validationForm(errors).js";
import { searchEtfiltreCategoryPlants, sortPlants } from "./filter.js";
import { getWeather } from "./api.js";
import { savePlantsinLS , getSavedPlantsFromLS } from "./localStorage.js";
import { saveSelectedWeatherCity , getSavedLastSelectedWeatherCity } from "./localStorage.js";

let allPlants = []

// modifier id is null at first bc no plants are being modified
let plantIDtWhenclickModifier = null







//  charger the plants avec fonction start de localstorage

const listMessage = document.getElementById("listMessage")

async function start(){
    listMessage.textContent = "Chargement...."

    // get savedPlants from localStorage
    try {
const savedPlantsFromLS =getSavedPlantsFromLS()
      if (savedPlantsFromLS !== null) {
         allPlants = savedPlantsFromLS


        // if there are no saved plants in local storage get plants from plants.json
        }else {
            allPlants = await getPlantsFromJson()
        }

        updateCards()
        showKpis(allPlants)


    }catch (error) {
        listMessage.textContent = "Erreur de chargement"

    }

}













// Search Filtre et Sort (function updateCards)  

const searchInput = document.getElementById("searchInput")
const categoryFilter = document.getElementById("categoryFilter")
const sortSelect = document.getElementById("sortSelect")


//  call it when the user types or chooses something
searchInput.addEventListener("input", updateCards)
categoryFilter.addEventListener("change", updateCards)
sortSelect.addEventListener("change", updateCards)  


//  the function that updates(shows the cards) after filtering or sorting ot searching in filter.js
function updateCards() {
const saerchFilter = searchEtfiltreCategoryPlants(allPlants, searchInput.value, categoryFilter.value)
const sortEnOrdre = sortPlants(saerchFilter, sortSelect.value)
// show allplants cards when sorted and when not
showAllPlantsCards(sortEnOrdre)


// if all cards are bein deleted 
if (allPlants.length === 0){
    listMessage.textContent = "L'inventaire est vide"

} else if (sortEnOrdre.length===0){
    listMessage.textContent = "Aucune plante ne correspond a votre recherche"


    // if nothing typed remove the message
}else {
    listMessage.textContent = ""
}



}











// formulaire dajout
const formDajoutModif = document.getElementById("plantAjoutFormulaire")



// recupering the errors in index.html

const errorName = document.getElementById("error-name")
const errorCategory = document.getElementById("error-category")
const errorExposition = document.getElementById("error-exposition")
const errorQuantity = document.getElementById("error-quantity")
const errorPrice = document.getElementById("error-price")
const errorImage = document.getElementById("error-image")
const errorArrosage =document.getElementById("error-arrosage")



// errors mn regex
function showErrors(errors) {

    errorName.textContent = errors.name 
    errorCategory.textContent =errors.category 
    errorExposition.textContent = errors.exposition 
    errorQuantity.textContent = errors.quantity 
    errorPrice.textContent = errors.price 
    errorImage.textContent = errors.image 
    errorArrosage.textContent = errors.watering


}



 // 
 //
const plantsContainer = document.getElementById("plantsContainer")

const nameInput = document.getElementById("name")
const scientificNameInput = document.getElementById("scientificName")
const arrosageInput = document.getElementById("watering")
const categoryInput = document.getElementById("category")
const expositionInput = document.getElementById("exposition")
const quantityInput = document.getElementById("quantity")
const priceInput = document.getElementById("price")
const imageInput = document.getElementById("image")

const titreForm = document.getElementById("titreForm")
const ajouterButton = document.getElementById("submitButton")
 const annulerButton = document.getElementById("cancelButton")

// 
//  read what the user typed
function readForm() {
    return {
        name: nameInput.value.trim(),
        scientificName: scientificNameInput.value.trim(),
        watering: arrosageInput.value,
        category: categoryInput.value,
        exposition: expositionInput.value,
        quantity: quantityInput.value.trim(),
        price: priceInput.value.trim(),
        image: imageInput.value.trim()
    }
}

//  fill a plant's data in the form when clickin modfying
function readPlant(plant) {
    nameInput.value = plant.name
    scientificNameInput.value = plant.scientificName
    arrosageInput.value = plant.watering
    categoryInput.value = plant.category
    expositionInput.value = plant.exposition
    quantityInput.value = plant.quantity
    priceInput.value = plant.price
    imageInput.value = plant.image
}

//  remove the old error messages
function clearErrors() {
    errorName.textContent = ""
    errorCategory.textContent = ""
    errorExposition.textContent = ""
    errorQuantity.textContent = "" 
    errorPrice.textContent = ""
    errorImage.textContent = ""
}




//  ADD a new plant
function addPlant(informations) {
    // cree identif unique de new plant avec date.now converti en string
    informations.id = String(Date.now())
    allPlants.push(informations)
    alert("Plante ajoutee avec succes")


    
}

  ////////////////////////////////////////////////////////////


// CLICK ON MODIFIER ( form switchmn ajouter l modifier (and reading the plant info))
plantsContainer.addEventListener("click", (e) => {
    const modifierButton = e.target.closest("[data-modifier]")
     
    if (!modifierButton) {
        return
    }

    const idModifier = modifierButton.dataset.modifier
    const plantwewantModifier = allPlants.find(plant => plant.id === idModifier)
    readPlant(plantwewantModifier)
    clearErrors()
    
    // switch to modify mode
    plantIDtWhenclickModifier = idModifier
    titreForm.textContent = "Modifier la plante"
    ajouterButton.textContent = "Enregistrer"
    annulerButton.classList.remove("hidden")


})



//  MODIFY an existing plant it saves the new values into the plant in allPlants
function modifyPlant(informations) {
    const plant = allPlants.find(plant => plant.id === plantIDtWhenclickModifier)

    plant.name = informations.name
    plant.watering = informations.watering
    plant.scientificName = informations.scientificName
    plant.category = informations.category
    plant.exposition = informations.exposition
    plant.quantity = informations.quantity
    plant.price = informations.price
    plant.image = informations.image

    alert("Plante modifiee avec succes")



}


////////////////////////////////////////////////////////////


//  submit btn (ajouter et (enregistrer in modfi)

formDajoutModif.addEventListener("submit", (e) => {
    e.preventDefault()

    const informations = readForm()
    const errors = checkInfoAjouterPlant(informations)
    showErrors(errors)

    // stop if there is an error
    if (errors.name || errors.category || errors.exposition || errors.quantity || errors.price || errors.image) {
        return 
    }

    // 
    informations.quantity = Number(informations.quantity)
    informations.price = Number(informations.price)

    // add or modify
    if (plantIDtWhenclickModifier === null) {
        addPlant(informations)
    } else {
        modifyPlant(informations)
    }

    updateCards()
    showKpis(allPlants)
    resetForm()
    savePlantsinLS(allPlants)
})






            //  reset form when clicker annuler while modif
            
            function resetForm() {
    formDajoutModif.reset()
    plantIDtWhenclickModifier = null
    // form get back to first ajouter
    titreForm.textContent = "Ajouter une plante"
    ajouterButton.textContent = "Ajouter"
//annuler bouton in the form   
    annulerButton.classList.add("hidden")
            }


            
          annulerButton.addEventListener("click", resetForm)
          
          

//////// DELETE



plantsContainer.addEventListener("click", (e)=> {
    const deleteButton = e.target.closest("[data-delete]")

    if (!deleteButton) {
        return
    }

    const deletedId = deleteButton.dataset.delete

    if(!confirm("Supprimer cette plante ?")) {
        return
    }

    
    allPlants = allPlants.filter(plant => plant.id !== deletedId)
    updateCards()               // update the cards without the deleted plant
    showKpis(allPlants)         // recalculate the KPIs
    savePlantsinLS(allPlants) // save the new list in localStorage

    alert("Plante supprimee avec succes")
})







///////weather
               

const weatherForm = document.getElementById("weatherForm")
const citySelected = document.getElementById("citySelected")
const weatherResult = document.getElementById("weatherResult")




// advice weather


function giveAdvice(weather) {
    if (weather.precipitation > 0) {
        return "Risque de pluie : réduire l'arrosage extérieur"
    }

    if (weather.temperature_2m >= 30) {
        return "Forte chaleur : surveiller l'hydratation"
    }

 return "Conditions normales : arrosage habituel"
}






//  the function that gets and shows the weather
async function showWeather() {
saveSelectedWeatherCity(citySelected.value)

weatherResult.textContent = "Chargement..."



try {
    const weather = await getWeather(citySelected.value)
// city not found
        if (weather === null) {
            weatherResult.textContent = "Ville introuvable"
            return
        }


        // show the weather
        weatherResult.innerHTML = `
            <p class = "text-red-600 font-semibold hover:opacity-70">Température : ${weather.temperature_2m} °C</p>
            <p class = "text-blue-500 font-semibold hover:opacity-70">Vent : ${weather.wind_speed_10m} km/h</p>
            <p class = "text-sky-400 font-semibold hover:opacity-70">Précipitations : ${weather.precipitation} mm</p>
        <p class="font-bold text-green-600"> => ${giveAdvice(weather)}</p>
`
    } catch (error) {
                // reseau problemee
        weatherResult.textContent = "Erreur réseau, réessayez"
}}

//  
weatherForm.addEventListener("submit", (e)=> {
 e.preventDefault()
    showWeather()
})


const savedCity = getSavedLastSelectedWeatherCity()
if ( savedCity !== null){
    citySelected.value = savedCity
    showWeather()
}


 




start()


