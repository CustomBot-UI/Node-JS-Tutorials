const express = require('express') // Express package ko server banane ke liye import karta hai
const app = express(); // Express application ka naya instance banata hai

app.get('/', (req, res) => { // root URL "/" ke liye GET request handle karta hai
    return res.send('Hello from Home Page.') // home page ka text browser ko bhejta hai
})

app.get('/about', (req, res) => { // "/about" URL ke liye GET request handle karta hai
    return res.send(`Hello from About Page. \n This is ${req.query.name} and I'm ${req.query.age} yrs old.`) // URL query se name aur age lekar response banata hai
})

app.listen(8000, () => console.log("Server Started")) // port 8000 par server start karta hai aur success message dikhata hai

