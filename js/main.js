import { getPlants } from "./api.js";
import { showAllPlantsCards } from "./afficherCartes.js";
import { showKpis } from "./kpi.js";
import { validerAjoutPlant } from "./validationForm.js";
import { filterPlants, sortPlants } from "./filter.js";
import { getWeather } from "./api.js";
import { savePlants , getSavedPlants } from "./localStorage.js";
import { saveWeatherCity , getSavedWeatherCity } from "./localStorage.js";

let allPlants = []


let modifierId = null



const listMessage = document.getElementById("listMessage")

async function start(){
    listMessage.textContent = "Chargement...."

    try {
const savedPlants = getSavedPlants()
if (savedPlants !== null) {
    allPlants = savedPlants

// If I already saved plants use them else load plants.json

}else {
    allPlants = await getPlants()
}
        listMessage.textContent = ""
        showAllPlantsCards(allPlants)
        showKpis(allPlants)


    }catch (error) {
        listMessage.textContent = "Erreur de chargement"

    }



}
start()





const formDajout = document.getElementById("plantAjoutFormulaire")



// recupering the errors in index.html

const errorName = document.getElementById("error-name")
const errorCategory = document.getElementById("error-category")
const errorExposition = document.getElementById("error-exposition")
const errorQuantity = document.getElementById("error-quantity")
const errorPrice = document.getElementById("error-price")
const errorImage = document.getElementById("error-image")




// 
function showErrors(errors) {

    errorName.textContent = errors.name 
    errorCategory.textContent =errors.category 
    errorExposition.textContent = errors.exposition 
    errorQuantity.textContent = errors.quantity 
    errorPrice.textContent = errors.price 
    errorImage.textContent = errors.image 
}







// /////////////////////////////////// FORM DAJOUT RECUPERER LES INFO DES PLANTS CARTES IN THE FORM AND ADDING //////////////////////////////////




formDajout.addEventListener("submit",  (e) =>{
    e.preventDefault()

    const informations = {
     name: document.getElementById("name").value.trim(),

     scientificName: document.getElementById("scientificName").value.trim(),

        category: document.getElementById("category").value,
      exposition: document.getElementById("exposition").value,
        quantity: document.getElementById("quantity").value.trim(),
        price: document.getElementById("price").value.trim(),
        image: document.getElementById("image").value.trim()
    }




    const errors = validerAjoutPlant(informations)
  showErrors(errors)




//   if errors
if (errors.name || errors.category || errors.exposition || errors.quantity || errors.price || errors.image) {
        return } 









                   // ADD the plant
informations.quantity = Number(informations.quantity)
informations.price = Number(informations.price)

if (modifierId === null) {
    // ADD
    informations.id = String(Date.now())
    allPlants.unshift(informations)
    alert("Plante ajoutee avec succes")
} else {



    
    // MODIFY
    const plant = allPlants.find(plant => plant.id === modifierId)

    plant.name = informations.name
    plant.scientificName = informations.scientificName
    plant.category = informations.category
    plant.exposition = informations.exposition
    plant.quantity = informations.quantity
    plant.price = informations.price
    plant.image = informations.image

    alert("Plante modifiee avec succes")
}

updatePage()
showKpis(allPlants)
resetForm()
savePlants(allPlants)

})
/////////////////////////////////////////////////////////////////////////////////////////////////////////////






                 /////////////////////////// DELETE ////////////////////////////

const plantsContainer = document.getElementById("plantsContainer")

plantsContainer.addEventListener("click", (e)=> {
    const deleteButton = e.target.closest("[data-delete]")

    if(!deleteButton) {
        return 
    }

    const deletedId = deleteButton.dataset.delete

    if(!confirm("Supprimer cette plante ?")) {
        return
    
    }


    allPlants = allPlants.filter(plant => plant.id !== deletedId)
    updatePage()
    showKpis(allPlants)
    savePlants(allPlants)
    alert("Plante supprimee avec succes")


})




                      // // Modofier




    const nameInput = document.getElementById("name")
const scientificNameInput = document.getElementById("scientificName")
const categoryInput = document.getElementById("category")
const expositionInput = document.getElementById("exposition")
const quantityInput = document.getElementById("quantity")
const priceInput = document.getElementById("price")
const imageInput = document.getElementById("image")

const formTitle = document.getElementById("formTitle")
const submitButton = document.getElementById("submitButton")

const cancelButton = document.getElementById("cancelButton")
 

             plantsContainer.addEventListener("click",  (e)=> {
    const modifierButton = e.target.closest("[data-modifier]")
    if (!modifierButton) {
        return
    }






    const idModifier = modifierButton.dataset.modifier

        const plantwewantModifier = allPlants.find(plant => plant.id === idModifier)

    nameInput.value = plantwewantModifier.name
    scientificNameInput.value = plantwewantModifier.scientificName
    categoryInput.value = plantwewantModifier.category
    expositionInput.value = plantwewantModifier.exposition
    quantityInput.value = plantwewantModifier.quantity
    priceInput.value = plantwewantModifier.price
    imageInput.value = plantwewantModifier.image


    modifierId = idModifier
    formTitle.textContent = "Modifier la plante"
    submitButton.textContent = "Enregistrer"
    cancelButton.classList.remove("hidden")
             })





            //  the annuler button in modifier form

            function resetForm() {
    formDajout.reset()
    modifierId = null
    formTitle.textContent = "Ajouter une plante"
    submitButton.textContent = "Ajouter"
    cancelButton.classList.add("hidden")
            }
          cancelButton.addEventListener("click", resetForm)  



                     // filter and sort select  

 // 1. find the three elements in the page
const searchInput = document.getElementById("searchInput")
const categoryFilter = document.getElementById("categoryFilter")
const sortSelect = document.getElementById("sortSelect")







// 2. the function that updates the cards
function updatePage() {
const filtered = filterPlants(allPlants, searchInput.value, categoryFilter.value)
const sorted = sortPlants(filtered, sortSelect.value)
showAllPlantsCards(sorted)

if (allPlants.length === 0){
    listMessage.textContent = "L'inventaire est vide"

} else if (sorted.length===0){
    listMessage.textContent = "Aucune plante ne correspond a votre recherche"


    // if nothing typed remove the message
}else {
    listMessage.textContent = ""
}
}



// 3. call it when the user types or chooses something
searchInput.addEventListener("input", updatePage)
categoryFilter.addEventListener("change", updatePage)
sortSelect.addEventListener("change", updatePage)  









//               Weather

const weatherForm = document.getElementById("weatherForm")
const cityInput = document.getElementById("cityInput")
const weatherResult = document.getElementById("weatherResult")




// advide weather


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
saveWeatherCity(cityInput.value)

weatherResult.textContent = "Chargement..."



try {
    const weather = await getWeather(cityInput.value)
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

//  the event only calls it
weatherForm.addEventListener("submit", function (e) {
 e.preventDefault()
    showWeather()
})


const savedCity = getSavedWeatherCity()
if ( savedCity !== null){
    cityInput.value = savedCity
    showWeather()
}