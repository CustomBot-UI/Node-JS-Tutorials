const express = require('express')
const app = express();

app.get('/', (req, res) => {
    return res.send('Hello from Home Page.')
})

app.get('/about', (req, res) => {
    return res.send(`Hello from About Page. \n This is ${req.query.name} and I'm ${req.query.age} yrs old.`)
})

app.listen(8000, () => console.log("Server Started"))

