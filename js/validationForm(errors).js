 export function checkInfoAjouterPlant (informations) {

    const errors ={}  


    let regexName=/^[A-Za-z][A-Za-z]/
    if (!regexName.test(informations.name)) {
        errors.name = " Nouveau Nom invalide (2 lettre ou plus)"
    }


    
    if (informations.category === "") {
        errors.category = "Choisissez une catégorie"
    }

    if (informations.exposition === "") {
        errors.exposition = "Choisissez une exposition"
    }

    if(informations.watering === ""){
        errors.watering ="Choisissez un arrosage"
    }

    
    if (!/^[0-9]+$/.test(informations.quantity)) {
        errors.quantity = "Quantité : nombre entier, 0 ou plus"
    }

    
    const regexPrice = /^[0-9]+(.[0-9]{1,2})?$/
    if (!regexPrice.test(informations.price) || Number(informations.price) <= 0) {
        errors.price = "Prix : nombre supérieur à 0 (exemple 45.5)"
    }

    const regexImage = /^https?:\/\/\S+$/
    if (informations.image !== "" && !regexImage.test(informations.image)) {
        errors.image = "Lien invalide (doit commencer par http:// ou https://)"
    }



    return errors
}
 

