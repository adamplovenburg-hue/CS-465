const mongoose = require('mongoose');

const dbURI = 'mongodb://127.0.0.1:27017/travlr';

mongoose.connect(dbURI);

mongoose.connection.on('connected', () => {
    console.log('mongoose connected to ' + dbURI);
});

mongoose.connection.on('error', (err) => {
    console.error('mongoose error: ' + err);
});

mongoose.connection.on('disconnected', () => {
    console.log('mongoose disconnected');
});

process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('mongoose disconnected through app termination');
    process.exit(0);
});