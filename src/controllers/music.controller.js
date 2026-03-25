const musicModel = require("../models/music.model");
const {uploadFile} = require("../services/storage.service");
const jwt = require("jsonwebtoken");
const albumModel = require("../models/album.model");    



 async function createMusic(req, res){
    const {uri, title, artist} = req.body;

  const token = req.cookies.token;

  if(!token){
    return res.status(401).json({message: "Unauthorized"});
  }
 
  
  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    if(decodedToken.role != "artist"){
        return res.status(403).json({message:"you don't have access to create an music"})
    }     
 
    const {title} = req.body;
    const file = req.file || (req.files && req.files[0]);

    if(!file){
        return res.status(400).json({message: "File is required"});
    }

    const result = await uploadFile(file);  
    
    const music = await musicModel.create({
      title,
      artist: decodedToken._id,
      uri: result.url
    });

    res.status(201).json({
      message: "Music created successfully", 
      music: {
          id: music._id,
          uri: music.uri,
          title: music.title,
          artist: music.artist
      }
    });

  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
        return res.status(401).json({message: "Unauthorized"});
    }
    console.log(error);
    return res.status(500).json({message: "Internal server error"});
  }
 }

async function createAlbum(req, res){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({message: "Unauthorized"});
    }

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        if(decodedToken.role != "artist"){
            return res.status(403).json({message:"you don't have access to create an album"})
        }

        const {title, musics, music} = req.body;
        
        let trackIds = musics || music;
        if (typeof trackIds === 'string') {
            try { trackIds = JSON.parse(trackIds); } 
            catch { trackIds = [trackIds]; }
        }

        const album = await albumModel.create({
            title,
            artist: req.user._id,
            musics: trackIds
        });
        res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics
            }
        });
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({message: "Unauthorized"});
        }
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

async function getAllMusics(req, res){
    const musics = await musicModel.find().populate("artist", "username email")

    res.status(200).json({message:"Musics fetch Sucessfully",
        musics:musics,
    })
}

 module.exports = {createMusic, createAlbum , getAllMusics};