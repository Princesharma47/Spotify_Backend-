const express = require("express");
const musicController = require("../controllers/music.controller");

const multer = require("multer");

const upload = multer({storage: multer.memoryStorage()})    ;

const router = express.Router();

router.post("/upload", upload.any(), musicController.createMusic);
router.post("/album", upload.any(), musicController.createAlbum);
router.get("/", musicController.getAllMusics);
router.get("/all", authUser, musicController.getAllMusics); 

module.exports = router;