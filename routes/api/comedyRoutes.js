const express = require('express')
const router = express.Router()
const axios = require('axios')
const PORT = process.env.PORT || 3002

// localhost:3002/animations
router.get('/', (req, res) => {

    const url = `https://api.sampleapis.com/movies/comedy`

    axios.get(url)
    .then(resp => {

        //console.log(data)
        res.render('pages/allMovies', {
            title: 'List of comedies',
            name:'List of comedies',
            data: resp.data,
            endpoint: 'comedy'
        })
    })
})

// single page
router.get('/:id', (req, res)=> {
    const endpoint = req.params.endpoint
    const id = req.params.id
    const url = `https://api.sampleapis.com/movies/comedy/${id}`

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