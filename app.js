// setup.. this is similar to when we use our default tags in html
const express = require("express");
var cors = require('cors')
//activiate this app variable to be an express server
const app = express();
app.use(cors())
const router = express.Router()

//start the web server... app.listen(portnumber, function)
//making an api using routes
// routes are used to handle browser requests. They look like URLs. The difference is that when a browser requests a route, it is dynamically handled by a function.

router.get("/songs", function(req,res){
    const songs = [
    {
        title: "We Found Love",
        artist: "Rihanna",
        popularity: 10,
        releaseDate: new Date(2011, 9, 22),
        genre: ["electro house"]
    },    
    {
        title: "Happy",
        artist: "Pharrell Williams",
        popularity: 10,
        releaseDate: new Date(2013, 11, 21),
        genre: ["soul", "new soul"]
    }
    ]
    res.json(songs)
})
//all requests that usually use an api start with /api... so the url would be localhost:3000/api/songs
app.use("/api", router)
app.listen(4000)