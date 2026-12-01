import { getPlants } from "./api";

const listMessage = document.getElementById("listMessage")

let allPlants = []

async function start(){
    listMessage.textContent = "Chargement...."

    try {
        allPlants = await getPlants()
        listMessage.textContent = ""
        console.log(allPlants)


    }catch (error) {
        listMessage.textContent = "Erreur de chargement"

    }



}
start()