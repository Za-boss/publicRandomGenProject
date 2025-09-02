"use strict";
/*

*/
const BIN_ID = "68b60cf443b1c97be93391c7"
const API_KEY = "$2a$10$.i12/2Y6Scle74nhTsBdHepfADCsA1gPDR.DCqcoLQaDYmlbuqG0W"
let characters = []
const generateStat = () => {
    let rolls = []
    for (let i = 0; i < 4; i++) {
        rolls.push(Math.ceil(Math.random() * 6));
    }
    rolls.sort((a, b) => a - b)
    let total = 0;
    for (let i = 1; i < rolls.length; i++) {
        total += rolls[i];
    }
    return total;
}
const createCharacterElement = (character) => {
    const container = document.querySelector("#listContainer")
    const charDiv = document.createElement("div")
    charDiv.classList.add("listItem")
    const charName = document.createElement("h1")
    const charClass = document.createElement("h2")
    const charRace = document.createElement("h2")
    const charBackground = document.createElement("h2")
    const charStats = document.createElement("h3")
    const charHP = document.createElement("h3")
    const charProficiencies = document.createElement("h4")
    charName.textContent = character.Name
    charClass.textContent = `Class: ${character.Class}`
    charRace.textContent = `Race: ${character.Race}`
    charBackground.textContent = `Background: ${character.Background}`
    charHP.textContent = `HP: ${character.HP}`
    charStats.textContent = `Stats: ${Object.entries(character.Skills)
        .map(([key, val]) => `${key}: ${val}`)
        .join(" | ")
    }`
    charProficiencies.textContent = `Proficiencies: ${character.Proficiencies.join(', ')}`

    charDiv.appendChild(charName)
    charDiv.appendChild(charClass)
    charDiv.appendChild(charRace)
    charDiv.appendChild(charBackground)
    charDiv.appendChild(charHP)
    charDiv.appendChild(charStats)
    charDiv.appendChild(charProficiencies)
    container.appendChild(charDiv)
} 
const generateCharacter = () => {
    let character = {
        "Name" : "",
        "Level" : 1,
        "HP" : null,
        "Race" : null,
        "Class" : null,
        "Background" : null,
        "Skills" : {
            "STR" : null,
            "DEX" : null,
            "CON" : null,
            "INT" : null,
            "WIS" : null,
            "CHA" : null
        },
        "Proficiencies" : []
    }
    let statRolls = []
    for (let i = 0; i < 6; i++) {
        statRolls.push(generateStat())
        statRolls.sort((a, b) => a - b)
    }
    getServerData().then(function (serverData) {
        let races = Object.keys(serverData.races)
        let selectedRace = races[Math.floor(Math.random() * races.length)]
        character.Race = selectedRace

        let nameType = serverData.races[selectedRace].nameType
        let firstNames = serverData.names[nameType].first
        let lastNames = serverData.names[nameType].last
        character.Name = firstNames[Math.floor(Math.random() * firstNames.length)] + " " + lastNames[Math.floor(Math.random() * lastNames.length)]

        let backgrounds = Object.keys(serverData.backgrounds)
        let selectedBackground = backgrounds[Math.floor(Math.random() * backgrounds.length)]
        character.Background = selectedBackground

        for (let i = 0; i < serverData.backgrounds[selectedBackground].skillProficiencies.length; i++) {
            character.Proficiencies.push(serverData.backgrounds[selectedBackground].skillProficiencies[i])
        }

        let classes = Object.keys(serverData.classes)
        let selectedClass = classes[Math.floor(Math.random() * classes.length)] 
        character.Class = selectedClass

        let selectionCount = serverData.classes[selectedClass].proficiencyCount
        let proficiencies = serverData.classes[selectedClass].skillProficiencies
        for (let i = 0; i < proficiencies.length; i++) {
            if (character.Proficiencies.includes(proficiencies[i])) {
                proficiencies.splice(i, 1)
            }
        }
        
        for (let i = 0; i < selectionCount; i++) {
            let selectedIndex = Math.floor(Math.random() * proficiencies.length)
            
            character.Proficiencies.push(proficiencies[selectedIndex])
            proficiencies.splice(selectedIndex, 1)
        }

        let unallocatedStats = Object.keys(character.Skills)
        let optimalStats = serverData.classes[selectedClass].optimalStats
        for (let i = 0; i < unallocatedStats.length; i++) {
            if (optimalStats.includes(unallocatedStats[i])) {
                unallocatedStats.splice(i, 1)
            }
        }
        for (let i = 0; i < optimalStats.length; i++) {
            character.Skills[optimalStats[i]] = statRolls[statRolls.length - 1] + (2 - i)
            statRolls.splice(statRolls.length - 1, 1)
        }
        for (let i = 0; i < unallocatedStats.length; i++) {
            let statIndex = Math.floor(Math.random() * statRolls.length)
            character.Skills[unallocatedStats[i]] = statRolls[statIndex]
            statRolls.splice(statIndex, 1)
        }
        console.log(unallocatedStats)
        //

        character.HP = serverData.classes[selectedClass].startingHP + (Math.floor((character.Skills.CON - 10) / 2))
        characters.push(character)
        createCharacterElement(character)
    })
}
const getServerData = () => {
    return fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
        headers: {
            'X-Master-Key': API_KEY
        }
    })
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Failed to fetch data")
        }
        return response.json()
    })
    .then(function (data) {
        return data.record
    }) 
}
document.querySelector("#generateCharacter").addEventListener('click', generateCharacter)