import { DockList } from "./dock.js"
import { HaulerList } from "./hauler.js"
// import { Assignments } from "./Assignments.js"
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
</article>
`


container.innerHTML = applicationHTML

