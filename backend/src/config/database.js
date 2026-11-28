const mongoose = require('mongoose');

async function connectDatabase() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('Db connected');
  
}

module.exports =  connectDatabase 
