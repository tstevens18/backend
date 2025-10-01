// setup.. this is similar to when we use our default tags in html
const express = require("express");
var cors = require('cors')
//activiate this app variable to be an express server
const app = express();
app.use(cors())
const router = express.Router()
const bodyParser = require('body-parser');
const Song = require("./models/song");

app.use(bodyParser.json())


//grab all the songs in a database

router.get("/songs", async(req,res) =>{
    try{
        const songs = await Song.find({})
        res.send(songs)
        console.log(songs)
    }
    catch (err){
        console.log(err)
    }
})

router.post("/songs", async(req,res) => {
    try{
        const song = await new Song(req.body)
        await song.save()
        res.status(201).json(song)
        console.log(song)
    }
    catch(err){
        res.status(400).send(err)
    }
})

// //all requests that usually use an api start with /api... so the url would be localhost:3000/api/songs
 app.use("/api", router)
 app.listen(4000)