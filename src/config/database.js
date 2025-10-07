const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://NehaChhatwani:Neha1234@clusternode.xb2yhzx.mongodb.net/devTinder");
        console.log("MongoDB connected ");
    } catch (err) {
        console.error("MongoDB connection error:", err.message);
        throw err;
    }
}

module.exports = connectDB;
