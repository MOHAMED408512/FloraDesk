//  html elements

const references = document.getElementById("references")
const quantiteTotale = document.getElementById("quantiteTotale")
const valeurDeStock = document.getElementById("valeurDeStock")

// for adding quantite totale

function addQuantiteTotale(total , plant) {

    return total+ plant.quantity


}

function addValeurDuStock (total , plant){
    return total + plant.quantity * plant.price

}

// calcul via reduce et filter (reference with filter , quantite totale et valeur de stock with reduce)

export function showKpis(plants){
    const inStock = plants.filter(plant=>plant.quantity>0)
    const totalQuantite =plants.reduce(addQuantiteTotale, 0)
    const totalValeurDeStock = plants.reduce(addValeurDuStock,0)



    // displaay reference with filter

references.textContent =inStock.length
quantiteTotale.textContent = totalQuantite
valeurDeStock.textContent =totalValeurDeStock + " DH"

 
}
