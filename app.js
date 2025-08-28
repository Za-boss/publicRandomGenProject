"use strict";
//first integrate the external api into this (fetching stuff)
//it should be just getting random star wars ships
let globalData = null
fetch("https://api.jsonbin.io/v3/b/68b07df2ae596e708fda318a")
.then(function (response) {
    response.json().then(function(data) {
        globalData = data.record
    })
})
