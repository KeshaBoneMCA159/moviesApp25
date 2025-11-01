const express = require('express')
const router = express.Router()
const axios = require('axios')
const PORT = process.env.PORT || 3002

// localhost:3002/animations
router.get('/', (req, res) => {

    const url = `https://api.sampleapis.com/movies/animation`

    axios.get(url)
    .then(resp => {

        //console.log(data)
        res.render('pages/allMovies', {
            title: 'List of animations',
            name:'List of animations',
            data: resp.data,
            endpoint: 'animation'
        })
    })
})

// single page
router.get('/:id', (req, res)=> {
    const endpoint = req.params.endpoint
    const id = req.params.id
    const url = `https://api.sampleapis.com/movies/animation/${id}`

    axios.get(url)
    .then(resp => {
        res.render('pages/singleMovie', {
            title: resp.data.title,
            name: resp.data.title,
            img: resp.data.posterURL,
            imdbLink: resp.data.imdbId,

        })
    })
})

module.exports = router