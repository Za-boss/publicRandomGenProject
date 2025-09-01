"use strict";
//on character generation, generate stats for STR, DEX, CON, INT, WIS, CHA, choose a background and a race, as well as a class
//for simplicity, all characters will start at level 1
//all characters get an assignable +1 and +2 bonus to their stats
const generateStat = () => {
    let rolls = []
    for (let i = 0; i < 4; i++) {
        rolls.push(Math.ceil(Math.random() * 6));
    }
    rolls.sort()
    let total = 0;
    for (let i = 1; i < rolls.length; i++) {
        total += rolls[i];
    }
    return total;
}
const generateCharacter = () => {
    for (let i = 0; i < 6; i++) {
        console.log(generateStat())
    }
}
document.querySelector("#generateCharacter").addEventListener('click', generateCharacter)
let globalData = null
fetch("https://api.jsonbin.io/v3/b/68b07df2ae596e708fda318a")
.then(function (response) {
    response.json().then(function(data) {
        globalData = data.record
    })
})
