// // create the HTML of one card

function createCard(plant) {
    let badgeStockCritique = ""

    if(plant.quantity <= 5) {
        badgeStockCritique = `<p class="bg-red-600 text-white p-1 rounded text-center">Stock critique !</p>
        `
    }

    return `<div class="bg-green-50 border-1 rounded p-3 hover:opacity-90 bg-green-300">
            <img src="${plant.image}" alt="${plant.name}" class="w-full h-40 object-cover rounded border-2">
            <h3 class="font-bold text-green-1000 mt-2 text-center hover:underline">~${plant.name} 🪴</h3>
            <p class="font-semibold">-${plant.scientificName}</p>
          <p>Catégorie : <span class="text-emerald-900 font-semibold hover:underline">${plant.category}</span></p>     
            <p>Arrosage :  <span class="text-emerald-900 font-semibold hover:underline">${plant.watering}</span></p>    
            <p>Exposition : <span class="text-emerald-900 font-semibold hover:underline">${plant.exposition}</span></p>
            <p>Quantité : <span class="text-emerald-900 font-semibold hover:underline">${plant.quantity}</span></p>
            <p>Prix : <span class ="font-bold">${plant.price} DH</span></p>
            ${badgeStockCritique}
            <button data-delete ="${plant.id}" class ="bg-red-600 text-white px-3 py-1 mt-3 rounded font-bold hover:opacity-70">Supprimer</button>
            <button data-modifier="${plant.id}" class="bg-green-600 text-white px-3 py-1 rounded font-bold hover:opacity-70">Modifier</button>            
        </div>
    `
}

// showing all the cards in the page

export function showAllPlantsCards(plants) {
    const plantsContainer = document.getElementById("plantsContainer")
    plantsContainer.innerHTML = plants.map(createCard).join("")
}