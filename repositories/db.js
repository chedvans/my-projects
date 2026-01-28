// repositories\db.js
const mongoose = require('mongoose');

async function connect() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB connected');
    } catch (error) {
        console.log(error);
        throw new Error('Error connecting to database');
    }
}

module.exports = { connect };