import { getHaulingShips } from "./database.js"

const hauler = getHaulingShips()

export const HaulerList = () => {

    let haulerHTML = "<ul>"

    for (const haulerObject of hauler) {
        // Convert each dock object to an <li> and append to the docksHTML string
        
                haulerHTML += `<li>${haulerObject.name}</li>`
                
    }
    haulerHTML += "</ul>"

    return haulerHTML

    }
