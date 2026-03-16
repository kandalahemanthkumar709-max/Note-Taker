const bcryptjs = require('bcryptjs');// npm install bcryptjs
// async function register(password){
//     // 1. generate salt
//     const salt = await bcryptjs.genSalt();
//     console.log('salt',salt,salt.length);

//     // 2. using salt generate hash password
//     const encryptPassword = await bcryptjs.hash(password,salt);
//     console.log('pass',encryptPassword,encryptPassword.length);
//}
async function loginUser(password){
const hashPassword = "$2b$10$DEzOexwN6mF6yVboGQTvWeYuHNNuVyFc7h8xIW48FVU1fL6GU/mna"
// inner working of compare method
const salt = hashPassword.slice(0,29);//extract the salt
console.log(salt);
const newHashPassword = await bcryptjs.hash(password,salt); // genarate a new hash from the extracted salt
if(newHashPassword == hashPassword){ // if the newHash and the existing hash matches
    console.log('valid');// pass is valid
}else{
    console.log('invalid');// invalid
}
}
loginUser('secret@123')

