// Express package ko HTTP server banane ke liye import karta hai
const express = require('express')

// Express ki application create karta hai
const app = express();

// Root route "/" ke liye GET request handle karta hai
app.get('/', (req, res) => {
    // Home page ka plain text browser ya client ko response ke tor par bhejta hai
    return res.send('Hello from Home Page.')
})

// "/about" route ke liye GET request handle karta hai
app.get('/about', (req, res) => {
    // URL query parameters se name aur age lekar about page ka response bhejta hai
    return res.send(`Hello from About Page. \n This is ${req.query.name} and I'm ${req.query.age} yrs old.`)
})

// 8000 port par server start karta hai aur server chalne ka message print karta hai
app.listen(8000, () => console.log("Server Started"))

