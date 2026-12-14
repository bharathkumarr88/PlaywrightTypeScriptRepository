
const {test, expect} = require("@playwright/test")
 
test("Playwright adfad Test", async function show(){
    console.log("demo2.spec.js File :- Playwright First Test using Named Function")
})
 
test("Playwright adfa Test", async function(){
    console.log("demo2.spec.js File :- Playwright Second Test using Ananymous Function")
})
 
test("Playwright adfa Test", async ()=>{
    console.log("demo2.spec.js File :- Playwright Third Test using Arrow Function")
})