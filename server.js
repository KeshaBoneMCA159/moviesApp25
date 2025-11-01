const express = require('express')
const server = express()
const router = require('./routes/router')
const PORT = process.env.PORT || 3002



server.use('/', router)
server.set('view engine', 'ejs')

server.listen(PORT, ()=> console.log(`Server is listening at http://localhost:${PORT}`))