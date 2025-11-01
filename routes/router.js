const express = require('express')
const router = express.Router()
const axios = require('axios')

router.use(express.static('public'))

// localhost:3002
router.get('/', (req, res)=> {
    
    const url = `https://sampleapis.com/api-list/movies`

    axios.get(url)
    .then(resp => {

    //console.log(resp.data)

        res.render('pages/home', {
            title: 'Ton of Movies',
            name: 'Ton of Movies App',
            data: resp.data,
            img: '/images/movie-theater.jpg'

        })
    })
})

const endpoints = [
    'comedy',
    'drama',
    'horror',
    'family',
    'animation',
    'classic',
    'western',
    'mystery'
]

endpoints.forEach(endpoint => {
    router.use(`/${endpoint}`, require(`./api/${endpoint}Routes`))
})

//router.use('/animation', require('./api/animationRoutes'))
//router.use('/classic', require('./api/classicRoutes'))
//router.use('/comedy', require('./api/comedyRoutes'))
//router.use('/drama', require('./api/dramaRoutes'))
//router.use('/horror', require('./api/horrorRoutes'))
//router.use('/family', require('./api/familyRoutes'))
//router.use('/mystery', require('./api/mysteryRoutes'))
//router.use('/western', require('./api/westernRoutes'))



router.use((req, res, next)=> {
    res.status(404)
    .render('pages/404', {
        title: '404 Error',
        name: 'LOL You Tried It!! This page doesn\'t exist'
    })
})

module.exports = router