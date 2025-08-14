import { getHaulingShips, getCargoShips } from "./database.js"

const cargoShips = getCargoShips()
const hauler = getHaulingShips()

document.addEventListener(
    "click",
    (clickEvent) => {
        const itemClicked = clickEvent.target
        // Was a hauler list item clicked?
        if (itemClicked.getAttribute('data-type') === 'hauler') {
         // Get the id of the hauler clicked
           const haulerId = Number(itemClicked.getAttribute('data-id'))

            // Start a counter variable at 0
           let counterVariable = 0
            // Iterate all of the shipping ships
            for (const cargoShipsObject of cargoShips) {
               
    
                // Does the haulerId foreign key match the id?
                if (haulerId === cargoShipsObject.hauler_id) {
                    // Increase the counter by 1
                    counterVariable += 1
 
                }

            }
            window.alert(`This hauler is carrying ${counterVariable} ships`)

        }

    }
)


export const HaulerList = () => {

    let haulerHTML = "<ul>"

    for (const haulerObject of hauler) {
        // Convert each dock object to an <li> and append to the docksHTML string
        
                haulerHTML += `<li data-type="hauler"
                                   data-id="${haulerObject.id}">${haulerObject.name}</li>`
                
    }
    haulerHTML += "</ul>"

    return haulerHTML

    }
