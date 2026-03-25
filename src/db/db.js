const mongoose = require("mongoose");



async function connectDB() {

mongoose.set('strictQuery',false);

    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        console.log("MongoDB connected");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}

module.exports = connectDB; 