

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

    cargoShips: [
        {
            id: 1,
            name: "Esso Atlantic",
            hauler_id: 3
        },
        {
            id: 2,
            name: "Proirial",
            hauler_id: 1
        },
        {
            id: 3,
            name: "Polaris Royal",
            hauler_id: 4
        },
        {
            id: 4,
            name: "Rivoli",
            hauler_id: 2
        },
        {
            id: 5,
            name: "Champs Élysée",
            hauler_id: 1
        },
        {
            id: 6,
            name: "Ever Ace",
            hauler_id: 3
        },
        {
            id: 7,
            name: "Nissei Maru",
            hauler_id: 4
        },
        {
            id: 8,
            name: "MSC Gülsün",
            hauler_id: 2
        },
        {
            id: 9,
            name: "HMM Rotterdam",
            hauler_id: 1
        },
        {
            id: 10,
            name: "CMA CGM Trocadero",
            hauler_id: 3
        }
    ]
}




export const getDocks = () => {
    return structuredClone(database.docks);
}

export const getHaulingShips = () => {
    // You write the code for copying the array and returning it
    return structuredClone(database.haulers)

    }

    export const getCargoShips = () => {
    // You write the code for copying the array and returning it
    return structuredClone(database.cargoShips)
}
