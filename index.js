require('dotenv').config()

const express = require('express');
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('hiteshdotcom')
})

// (req, res) are the callback functions that are executed when the route is matched. `req` is the request object and `res` is the response object.
// whenever you change in code you need to restart the server to see the changes. You can use nodemon for that. Install it globally using npm install -g nodemon and then run your app using nodemon index.js instead of node index.js.

app.get('/login', (req, res) => {
    res.send('<h1>please login to continue</h1>')
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Chai aur code</h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})