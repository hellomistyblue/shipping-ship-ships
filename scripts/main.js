import { DockList } from "./dock.js"
// import { CityList } from "./CityList.js"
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

</article>
`


container.innerHTML = applicationHTML

