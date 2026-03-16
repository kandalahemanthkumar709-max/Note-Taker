const mongoose = require('mongoose');
const configureDB = async function(){
try{
const db = await mongoose.connect(process.env.DB_URL);
console.log('connected to db')
}catch(err){
    console.log("error connected to db")
}
}
module.exports = configureDB;