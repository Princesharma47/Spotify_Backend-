const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file) {
    try {
        const result = await imagekit.upload({
            file: file.buffer,
            fileName: file.originalname,
            folder: "yt-complete-backend/music"
        });
        return result;
    } catch (error) {
        throw error;
    }
}

module.exports = {uploadFile};
