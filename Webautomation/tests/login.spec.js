
const {test, expect} = require("@playwright/test")
 
test("Playwright First dasfsa", async function show(){
    console.log("demo2.spec.js File :- Playwright First Test using Named Function")
})
 
test("Playwright Second adfa", async function(){
    console.log("demo2.spec.js File :- Playwright Second Test using Ananymous Function")
})
 
test("Playwright Third adfad", async ()=>{
    console.log("demo2.spec.js File :- Playwright Third Test using Arrow Function")
})