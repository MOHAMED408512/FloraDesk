import { getPlants } from "./api.js";
import { showAllPlantsCards } from "./afficherCartes.js";
import { showKpis } from "./kpi.js";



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