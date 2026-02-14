export default [
    {
        id: 1,
        icon: "/images/actions/action-1.jpg",
        name: "Attack",
        damage: 1,
        cost: 10,
        description: "Deal 1 damage",
        sound_success: "hit.mp3",
        sound_fail: "miss.mp3",
    },
    {
        id: 2,
        icon: "/images/actions/action-2.jpg",
        name: "Bleed",
        damage: 2,
        cost: 20,
        effect: {
            duration: 3,
            damage: 1
        },
        description: "Deal 2 damage and 1 damage per turn. Lasts 3 turns",
        sound_success: "hit.mp3",
        sound_fail: "miss.mp3",
    },
    {
        //Додумать
        id: 3,
        icon: "/images/actions/action-3.jpg",


        name: "Sleep",
        cost: 0,
        target: "self",
        effect: {
            damage_mp: -10,
            end_turn: true
        },
        description: "Deal 2 damage and 1 damage per turn. Lasts 3 turns",
        sound_success: "hit.mp3",
        sound_fail: "miss.mp3",
    },
]