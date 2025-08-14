import { DockList } from "./dock.js"
import { HaulerList } from "./hauler.js"
import { cargoShipsList } from "./cargoShips.js"
// import { RegisteredPets } from "./RegisteredPets.js"


const container = document.querySelector("#container")

const applicationHTML = `
<h1>Shipping Ship Ships</h1>
<article class="details">
    <section class="detail--column list details__docks">
        <h2>Docks with Service</h2>
        ${DockList()}
    </section>
    <section class="detail--column list details__haulers">
        <h2>Haulers</h2>
        ${HaulerList()}
    </section>
        <section class="detail--column list details__cargoShips">
        <h2>Cargo Ships</h2>
        ${cargoShipsList()}
    </section>
</article>
`


container.innerHTML = applicationHTML

