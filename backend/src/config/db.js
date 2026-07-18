const mongoose = require('mongoose');
const createDefaultAdmin = require("../utils/createDefaultAdmin");

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            dbName: process.env.DB_NAME
        });
        console.log(`MongoDB Connected to database: ${conn.connection.name}`);
        await createDefaultAdmin()
    } catch (error) {
        console.error(`Database Connection Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;

