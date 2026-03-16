const mongoose = require('mongoose');
const { Schema , model} = mongoose;
const userSchema = new Schema ({
    username : String,
    email : String,
    password : String,
    role:{
        type : String,
        default:'user',
        enum :['admin','moderator','user']

    }
}, { timestamps :true});
const User = model ('user',userSchema);
module.exports= User;