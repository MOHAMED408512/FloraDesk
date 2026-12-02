// // create the HTML of one card

function createCard(plant) {
    let badgeStockCritique = ""

    if(plant.quantity <= 5) {
        badgeStockCritique = `<p class="bg-red-600 text-white p-1 rounded text-center">Stock critique !</p>
        `
    }

    return `<div class="bg-green-50 border rounded p-3">
            <img src="${plant.image}" alt="${plant.name}" class="w-full h-40 object-cover rounded">
            <h3 class="font-bold">${plant.name}</h3>
            <p class="italic">${plant.scientificName}</p>
            <p>Catégorie : ${plant.category}</p>
            <p>Exposition : ${plant.exposition}</p>
            <p>Quantité : ${plant.quantity}</p>
            <p>Prix : ${plant.price} DH</p>
            ${badgeStockCritique}
            <button data-delete ="${plant.id}" class ="bg-red-600 text-white px-3 py-1 mt-3 rounded font-bold">Supprimer</button>
            <button data-modifier = ${plant.id}" class ="bg-green-600 text-white px-3 py-1 mt-3 rounded font-bold">Modifier</button>
            
        </div>
    `
}

// showing all the cards in the page

export function showAllPlantsCards(plants) {
    const plantsContainer = document.getElementById("plantsContainer")
    plantsContainer.innerHTML = plants.map(createCard).join("")
}