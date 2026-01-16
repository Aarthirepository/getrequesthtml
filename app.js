const express = require('express')
const path = require('path')

const app = express()
const productRouters = require('./routes/productsRoutes')

app.use('/', productRouters)

app.listen(3000, ()=>{
    console.log("Sever is running")
})