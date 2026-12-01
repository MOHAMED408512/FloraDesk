import { getPlants } from "./api.js";
import { showAllPlantsCards } from "./afficherCartes.js";
import { showKpis } from "./kpi.js";
import { validerAjoutPlant } from "./validationForm.js";

const listMessage = document.getElementById("listMessage")



let allPlants = []



async function start(){
    listMessage.textContent = "Chargement...."

    try {
        allPlants = await getPlants()
        listMessage.textContent = ""
        showAllPlantsCards(allPlants)
        showKpis(allPlants)


    }catch (error) {
        listMessage.textContent = "Erreur de chargement"

    }



}
start()





const formDajout = document.getElementById("plantAjoutFormulaire")


// recupering the errors in index
const errorName = document.getElementById("error-name")
const errorCategory = document.getElementById("error-category")
const errorExposition = document.getElementById("error-exposition")
const errorQuantity = document.getElementById("error-quantity")
const errorPrice = document.getElementById("error-price")
const errorImage = document.getElementById("error-image")

function showErrors(errors) {

    errorName.textContent = errors.name || ""
    errorCategory.textContent =errors.category || ""
    errorExposition.textContent = errors.exposition || ""
    errorQuantity.textContent = errors.quantity || ""
    errorPrice.textContent = errors.price || ""
    errorImage.textContent = errors.image || ""
}




formDajout.addEventListener("submit", function (event) {
    event.preventDefault()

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

// give the plant an id  
// button gives back the id as text, so new ids must be text too like "plt-001" in  plants.JSON
informations.id = String(Date.now())

allPlants.unshift(informations)

showAllPlantsCards(allPlants)

// kpi modifier when ajouter
showKpis(allPlants)
// form dajout gonna reset 
formDajout.reset()
alert("Plante ajoutee avec succes")
})






// // DELETE 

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
    showAllPlantsCards(allPlants)
    showKpis(allPlants)
    alert("Plante supprimee avec succes")


})