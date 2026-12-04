export function searchEtfiltreCategoryPlants(plants, searchText, category) {
    const text = searchText.toLowerCase()

    const result = plants.filter(plant => {
        const name = plant.name.toLowerCase()
        const scientific = plant.scientificName.toLowerCase()

        const matchSearch = name.includes(text) || scientific.includes(text)
        const matchCategory = category === "all" || plant.category === category

        return matchSearch && matchCategory
    })

    return result
}






export function sortPlants(plants, sortType) {


    if (sortType === "name-asc") {
        plants.sort((a, b) => a.name.localeCompare(b.name))
    }


    if (sortType === "name-desc") {
        plants.sort((a, b) => b.name.localeCompare(a.name))
    }
    if (sortType === "price-asc") {
        plants.sort((a, b) => a.price - b.price)
    }
    if (sortType === "price-desc") {
        plants.sort((a, b) => b.price - a.price)
    }
    if (sortType === "quantity-asc") {
        plants.sort((a, b) => a.quantity - b.quantity)
    }
    if (sortType === "quantity-desc") {
        plants.sort((a, b) => b.quantity - a.quantity)
    }

    return plants
}