require('dotenv').config()

const express = require('express')
const path = require("path")

const app = express()
const port = process.env.PORT


app.use(express.json());

app.get('/', (req, res) => {
  res.send('My Week 2 API!')
});

app.post('/user', (req, res) => {
    console.log (req.body)
  if (!req.body.name || !req.body.email) {res.status(400).send("Invalid input")}  
  res.send('Hello, ' + req.body.name)
});


app.get('/user/:id', (req, res) => {
    console.log(req.params)
    if (!req.params) {res.status(400).send("Invalid input")} 
  res.send("User " + req.params.id + " profile")
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
