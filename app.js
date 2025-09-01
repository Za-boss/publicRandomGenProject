"use strict";
/*
on character generation, generate stats for STR, DEX, CON, INT, WIS, CHA, choose a background and a race, as well as a class
for simplicity, all characters will start at level 1
all characters get an assignable +1 and +2 bonus to their stats

server side stuff:
classes:
(optimal stat spread)
(starting hp)
(skill proficiencies)

backgrounds:
(add skill proficiencies)

races:
(determines the name your character will have)

names:
just a bunch of random names based on your current race

client side stuff:
stats

*/
const BIN_ID = "68b60cf443b1c97be93391c7"
const API_KEY = "$2a$10$.i12/2Y6Scle74nhTsBdHepfADCsA1gPDR.DCqcoLQaDYmlbuqG0W"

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
        "Proficiencies" : [

        ]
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

        //finish up class stuff and skill values when you come back to this
        let classes = Object.keys(serverData.classes)
        let selectedClass = classes[Math.floor(Math.random() * classes.length)] 
        character.Class = selectedClass

        let selectionCount = serverData.classes[selectedClass].proficiencyCount
        let proficiencies = serverData.classes[selectedClass].skillProficiencies
        let loopCount = 0
        // for this section, go through the provided proficiencies, if a proficiency has already been selected in the background selector, remove it from the array
        //each time a new proficiency is selected, remove it from the proficiencies array
        
        for (let i = 0; i < selectionCount; i++) {
            let selectedIndex = Math.floor(Math.random() * proficiencies.length - loopCount)

            if (selectedIndex < 0 || selectedIndex > proficiencies.length - 1) {
                console.log("selected out of range")
                console.log(selectedIndex)
            }
            
            character.Proficiencies.push(proficiencies[Math.floor(Math.random() * proficiencies.length)])
            loopCount++
        }
        
        console.log(serverData)
        console.log(character)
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