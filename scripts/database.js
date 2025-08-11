

const database = {
    docks: [
        { id: 1, location: "Shanghai, China", volume: "43.5" },
        { id: 2, location: "Busan, South Korea", volume: "21.6" },
        { id: 3, location: "Rotterdam, The Netherlands", volume: "14.35" },
        { id: 4, location: "Antwerp, Belgium", volume: "12.04" }
    ],

    haulers: [
        { id: 1, name: "Pioneering Spirit", dock_id: 1 },
        { id: 2, name: "Boaty McBoatface", dock_id: 2 },
        { id: 3, name: "Seawise Giant", dock_id: 3 },
        { id: 4, name: "Seabreeze", dock_id: 4 }

    ],
}



export const getDocks = () => {
    return structuredClone(database.docks);
}

export const getHaulingShips = () => {
    // You write the code for copying the array and returning it
    return structuredClone(database.haulers)

    }
