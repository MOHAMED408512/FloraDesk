import { getPlants } from "./api.js";
import { showAllPlantsCards } from "./afficherCartes.js";


const listMessage = document.getElementById("listMessage")

let allPlants = []

async function start(){
    listMessage.textContent = "Chargement...."

    try {
        allPlants = await getPlants()
        listMessage.textContent = ""
        showAllPlantsCards(allPlants)


    }catch (error) {
        listMessage.textContent = "Erreur de chargement"

    }



}
start()