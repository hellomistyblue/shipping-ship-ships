import { getCargoShips, getHaulingShips } from "./database.js"


const cargoShips = getCargoShips()
const haulers = getHaulingShips()

document.addEventListener(
    "click",
    (clickEvent) => {
        const itemClicked = clickEvent.target
        // Was a shipping ship list item clicked?
        if (itemClicked.getAttribute('data-type') === 'cargoShips') {
            // Get the haulerId value of the shipping ship clicked
           const haulerIdFromCargoShip = Number(itemClicked.getAttribute('data-hauler_id'))
           let cargoShipName = itemClicked.getAttribute(`data-name`)
            // Define a default object for the found hauler
            let haulingShip = { name: "Incorrect" }
            
            // Iterate the array of hauler objects
            for (const haulerObject of haulers) { 
                // Does the haulerId foreign key match the id of the current hauler?
                if (haulerIdFromCargoShip === haulerObject.id) {
                 // Reassign the value of `haulingShip` to the current hauler
                    haulingShip.name = haulerObject.name
                }
                


            }

            // Show an alert to the user with this format...
            // Palais Royal is being hauled by Seawise Giant
            window.alert(`${cargoShipName} is being hauled by ${haulingShip.name}`)

        }
    }
)







export const cargoShipsList = () => {

    let cargoShipsHTML = "<ul>"

    for (const cargoShipsObject of cargoShips) {
        // Convert each dock object to an <li> and append to the docksHTML string
        
                cargoShipsHTML += `<li data-type="cargoShips"
                                       data-name="${cargoShipsObject.name}"
                                       data-hauler_id="${cargoShipsObject.hauler_id}"
                                    >
                                        ${cargoShipsObject.name}
                                    </li>`
                
    }
    cargoShipsHTML += "</ul>"

    return cargoShipsHTML

    }
