const mongoose = require('mongoose');

const mongo_URI = process.env.MONGODB_URI;

mongoose.connect(mongo_URI) 
    .then(()=>{
        console.log('Connected to MongoDB✅');
    }).catch((err)=>{
        console.log('Error conncting to MongoDB❌', err);

    })
    