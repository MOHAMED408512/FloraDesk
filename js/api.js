export async function getPlants () {
    const response = await fetch ("./data/plants.json")

if (!response.ok) {
    return null
}

const data = await response.json()
return data.plants
}
