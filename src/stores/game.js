import { ref/*, computed*/ } from 'vue'
import { defineStore } from 'pinia'

import dataMain from '../data/main'
import dataSettings from '../data/settings'
import dataSkills from '../data/skills'
import dataLocations from '../data/locations'

export const useGameStore = defineStore('game', () => {
//   const main = ref([])
//   const settings = ref([])
//   const skills = ref([])
const main = ref(dataMain)
const settings = ref(dataSettings)
const skills = ref(dataSkills)
const locations = ref(dataLocations)

function getSpell(id) {
    const foundSkill = skills.value.find(skill => {
        return skill.id === id
    })

    if (foundSkill) {
        return foundSkill
    } else {
        return {}
    }
}

function getMenuItem(id) {
    const foundMenuItem = settings.value.menu_items.find(menuItem => {
        return menuItem.id === id
    })

    if (foundMenuItem) {
        return foundMenuItem
    } else {
        return {}
    }
}

function getLocation(id) {
    const foundLocation = locations.value.find(locationItem => {
        return locationItem.id === id
    })

    if (foundLocation) {
        return foundLocation
    } else {
        return {}
    }
}


//   const doubleCount = computed(() => count.value * 2)
//   function increment() {
//     count.value++
//   }

  return { main, settings, getMenuItem, locations, getLocation, skills, getSpell, /*, doubleCount, increment*/ }
})
