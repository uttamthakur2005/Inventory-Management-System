require('dotenv').config();
const app = require('./app');
const connectDatabase = require('./config/database');

connectDatabase()

app.listen(5000, ()=> {
  console.log('server is running on port no 5000');
  
})
