const express = require('express')
const app = express()
require('dotenv').config()
const port = process.env.PORT

// Ajouter ici :
// Middleware
require('./db')
app.use(express.json())
const postsRoutes = require('./routes/postsRoutes')
const usersRoutes = require('./routes/usersRoutes')


// routes
app.use('/api/posts', postsRoutes)
app.use('/api/users', usersRoutes)

app.get('/', (req, res)=>{
    res.send("Blog")
})

app.listen(port, ()=>{
    console.log(`Serveur démarré sur http://localhost:${port}`)
    })