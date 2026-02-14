export default {
    // skills: [], // Добавлять сюда врагов умения предметы?
    // enemies: [],
    story: [
        {
            id: 1,
            type: 'text',
            content: 'the game begins'
        },
        {
            id: 2,
            type: 'text',
            content: 'you meet enemy'
        },
        {
            id: 3,
            type: 'fight',
            content: {
                enemy1: {
                    lvl: 1,
                    hp: 50,
                    mana: 25,
                    skills: [
                        {
                            name: 'normal hit',
                            type: 'damage',
                            value: '2',
                            mana_cost: 3 
                        },
                        {
                            name: 'Heavy hit',
                            type: 'damage',
                            value: 10,
                            mana_cost: 10 
                        }
                    ]
                }
            }
        },
        {
            id: 4,
            type: 'text',
            content: 'you won the battle'
        },
    ],

}
