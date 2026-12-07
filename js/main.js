import { getPlantsFromJson } from "./api.js";
import { showAllPlantsCards } from "./afficherCartes.js";
import { showKpis } from "./kpi.js";
import { checkInfoAjouterPlant } from "./validationForm(errors).js";
import { searchEtfiltreCategoryPlants, sortPlants } from "./filter.js";
import { getWeather } from "./api.js";
import { savePlantsFromLS , getSavedPlantsFromLS } from "./localStorage.js";
// import { saveWeatherCity , getSavedWeatherCity } from "./localStorage.js";
import { startPagination } from "./pagination.js";

let allPlants = []

// modifier id is null at first bc no plants are being modified
let plantBeingModifierId = null





//  lod the plants start
const listMessage = document.getElementById("listMessage")

async function start(){
    listMessage.textContent = "Chargement...."

    // get savedPlants from localStorage
    try {
const savedPlants =getSavedPlantsFromLS()
      if (savedPlants !== null) {
         allPlants = savedPlants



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











// updating cards FILTEr SORT SEARCH AND SHOW THE cARDS  

const searchInput = document.getElementById("searchInput")
const categoryFilter = document.getElementById("categoryFilter")
const sortSelect = document.getElementById("sortSelect")







//  the function that updates the cards after filtering or sorting ot searching
function updateCards() {
const saerchFilter = searchEtfiltreCategoryPlants(allPlants, searchInput.value, categoryFilter.value)
const sortEnOrdre = sortPlants(saerchFilter, sortSelect.value)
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

startPagination()
}



//  call it when the user types or chooses something
searchInput.addEventListener("input", updateCards)
categoryFilter.addEventListener("change", updateCards)
sortSelect.addEventListener("change", updateCards)  








// formulaire dajout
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







//////////////// FORM DAJOUT RECUPERER LES INFO DES PLANTS CARTES IN THE FORM AND ADDING




formDajout.addEventListener("submit",  (e) =>{
    e.preventDefault()

    const informations = {
     name: document.getElementById("name").value.trim(),

     scientificName: document.getElementById("scientificName").value.trim(),
       watering : document.getElementById("watering").value,
        category: document.getElementById("category").value,
      exposition: document.getElementById("exposition").value,
        quantity: document.getElementById("quantity").value.trim(),
        price: document.getElementById("price").value.trim(),
        image: document.getElementById("image").value.trim()
    }



    const errors = checkInfoAjouterPlant(informations)
  showErrors(errors)



// If any field has an error message I stop the function with return so an invalid plant is never added or modified
//   if errors
if (errors.name || errors.category || errors.exposition || errors.quantity || errors.price || errors.image) {
        return } 

    


                   // ADD the plant
informations.name =(informations.name)
informations.scientificName =(informations.scientificName)
informations.exposition =(informations.exposition)
informations.category = (informations.category)
informations.quantity =(informations.quantity)
informations.image = (informations.image)
informations.quantity = Number(informations.quantity)
informations.price = Number(informations.price)

// if (plantBeingModifierId === null) {
//     // ADD
//     informations.id = String(Date.now())
//     allPlants.unshift(informations)
//     alert("Plante ajoutee avec succes")
// } else {



    
    // MODIFY get the we wannt modified plant and start modifying it
    const plant = allPlants.find(plant => plant.id === plantBeingModifierId)
// put the thing you want to modifier
    plant.name = informations.name
    plant.watering = informations.watering
    plant.scientificName = informations.scientificName
    plant.category = informations.category
    plant.exposition = informations.exposition
    plant.quantity = informations.quantity
    plant.price = informations.price
    plant.image = informations.image

    alert("Plante modifiee avec succes")
// }

updateCards()         // update the cards with the new or modified plant
showKpis(allPlants)   // recalculate the KPIs
resetForm()
savePlantsFromLS(allPlants)   // save the new list in localStorage

})







///////////////////////////// MODIFY a PLANT

const plantsContainer = document.getElementById("plantsContainer")

                      // // Modifier

// getting html elements
    const nameInput = document.getElementById("name")
const scientificNameInput = document.getElementById("scientificName")
const arrosageInput = document.getElementById("watering")
const categoryInput = document.getElementById("category")
const expositionInput = document.getElementById("exposition")
const quantityInput = document.getElementById("quantity")
const priceInput = document.getElementById("price")
const imageInput = document.getElementById("image")

const formTitle = document.getElementById("formTitle")
const ajouterButton = document.getElementById("submitButton")

const annulerButton = document.getElementById("cancelButton")




 // MODIFY step 1 click on Modifier to fill the form with the plant informations

             plantsContainer.addEventListener("click",  (e)=> {
    const modifierButton = e.target.closest("[data-modifier]")
    if (!modifierButton) {
        return
    }
    errorName.textContent = ""
    errorCategory.textContent = ""
    errorExposition.textContent = ""
    errorQuantity.textContent = ""
    errorPrice.textContent = ""
    errorImage.textContent = ""

 // the plant of the clicked button
    const idModifier = modifierButton.dataset.modifier
// find it
        const plantwewantModifier = allPlants.find(plant => plant.id === idModifier)



            // put its data in the form

    nameInput.value = plantwewantModifier.name
    scientificNameInput.value = plantwewantModifier.scientificName
    arrosageInput.value = plantwewantModifier.watering
    categoryInput.value = plantwewantModifier.category
    expositionInput.value = plantwewantModifier.exposition
    quantityInput.value = plantwewantModifier.quantity
    priceInput.value = plantwewantModifier.price
    imageInput.value = plantwewantModifier.image

// modify mode 

    plantBeingModifierId = idModifier
    formTitle.textContent = "Modifier la plante"
    ajouterButton.textContent = "Enregistrer"
    annulerButton.classList.remove("hidden")
             })





            //  the annuler button in modifier form

            function resetForm() {
    formDajout.reset()
    plantBeingModifierId = null
    formTitle.textContent = "Ajouter une plante"
    ajouterButton.textContent = "Ajouter"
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
    savePlantsFromLS(allPlants) // save the new list in localStorage

    alert("Plante supprimee avec succes")
})





///////weather
               

const weatherForm = document.getElementById("weatherForm")
const cityInput = document.getElementById("cityInput")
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
// weatherForm.addEventListener("submit", function (e) {
//  e.preventDefault()
//     showWeather()
// })


// const savedCity = getSavedWeatherCity()
// if ( savedCity !== null){
//     cityInput.value = savedCity
//     showWeather()
// }



start()


