const express = require('express')
const app = express()
const port = 3000

// Home route
app.get('/', (req, res) => {
    res.send('Hello World!')
})

// Name route
app.get('/name', (req, res) => {
    res.send('Rajan')
})

// Color route
app.get('/color', (req, res) => {
    res.send('white')
})

// Registration number route
app.get('/regnumber', (req, res) => {
    res.send('3025')
})

// Start server
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})