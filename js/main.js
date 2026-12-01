import { getPlants } from "./api.js";
import { showAllPlantsCards } from "./afficherCartes.js";
import { showKpis } from "./kpi.js";
import { validerAjoutPlant } from "./validation.js";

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


formDajout.addEventListener("submit", function (event) {
    event.preventDefault()

    const informations = {
     name: document.getElementById("name").value.trim(),
        category: document.getElementById("category").value,
      exposition: document.getElementById("exposition").value,
        quantity: document.getElementById("quantity").value.trim(),
        price: document.getElementById("price").value.trim(),
        image: document.getElementById("image").value.trim()
    }

    const errors = validerAjoutPlant(informations)
    console.log(errors)})