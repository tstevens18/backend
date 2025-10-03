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


//Grab a single song in the database
router.get("/songs/:id", async (req,res) =>{
    try{
        const song = await Song.findById(req.params.id)
        res.json(song)

    }
    catch{
        res.status(400).send(err)
    }
})

//update is to update an existing record/resource/database entry.. it uses a put request
router.put("/songs/:/id", async(req,res) =>{
    //first we need to find and update the song the front end wants us to update
    //to do this we need to request the id of hte song from request
    //and the find it in the database and update it

    try{
        const song = req.body
        await Song.updateOne({_id: req.params.id}, song)
        console.log(song)
        res.sendStatus(204)
    }
    catch(err){
            res.status(400).send(err)
    }
})




// //all requests that usually use an api start with /api... so the url would be localhost:3000/api/songs
 app.use("/api", router)
 app.listen(4000)