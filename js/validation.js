 export function validerAjoutPlant (informations) {

    const errors ={}  


    let regexName=/^[A-Za-z][A-Za-z]{1,39}$/
    if (!regexName.test(informations.name)) {
        errors.name = "Nom invalide (2 à 40 lettres)"
    }


    
    if (informations.category === "") {
        errors.category = "Choisissez une catégorie"
    }

    if (informations.exposition === "") {
        errors.exposition = "Choisissez une exposition"
    }

    
    if (!/^\d+$/.test(informations.quantity)) {
        errors.quantity = "Quantité : nombre entier, 0 ou plus"
    }

    if (!/^\d+([.,]\d{1,2})?$/.test(informations.price)) {
        errors.price = "Prix invalide (exemple : 15 ou 15,50)"
    } else if (Number(informations.price.replace(",", ".")) <= 0) {
        errors.price = "Le prix doit être plus grand que 0"
    }

    if (informations.image !== "" && !/^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i.test(informations.image)) {
        errors.image = "URL d'image invalide"
    }

    return errors
}
 

