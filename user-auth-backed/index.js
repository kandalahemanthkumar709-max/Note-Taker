require('dotenv').config(); // npm install dotenv

const express =require('express'); // npm install express

const configureDB = require('./config/db');
const usersCltr = require('./app/controlers/user-controler');
const UserAuthantication = require('./app/middlewares/user-autentication');
const authorizeUser = require('./app/middlewares/authorize');
const noteCltr = require('./app/controlers/note-controler');
const morgan = require('morgan'); // npm install morgan
const cors = require("cors")
const fs = require('fs');
const path = require('path');

const app = express();
const port =process.env.PORT || 5000

app.use(express.json());
app.use(cors());

//app.use(morgan('tiny'));

app.use(morgan('common', {
  stream: fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' })
}));
/*app.use(((req,res,next)=>{
const secret =req.headers['authorization'];
// used only small letter for authorization;
if(secret === process.env.JWS_PASSWORD){
    next();
}else{
    res.status(403).json({error:"Acess denied. Invalid secret key."})
}
}) application leavel middle this for all api
*/ 

configureDB();


// app.post('/api/users/register',/*((req,res,next)=>{
// const secret =req.headers['authorization'];
// // used only small letter for authorization;
// if(secret === process.env.JWS_PASSWORD){
//     next();
// }else{
//     res.status(403).json({error:"Acess denied. Invalid secret key."})
// }
// }) this not right way this for only one api
// */usersCltr.register);

// user register
app.post('/api/users/register',usersCltr.register)

// user ligin
app.post('/api/users/login',usersCltr.login);

//to acess accout info ,first check if the user is logged in
// verify the token
app.get( '/api/users/account', UserAuthantication , usersCltr.account);

// get all users information
// authorizeUser(['admin','moderator']) means how has access to this /api/users/all route this authorizeUser is a HOF 
// here UserAuthantication not passing any argument but in authorizeUser(['admin','moderator']) passed as the argument that why we make as HOF
app.get( '/api/users/all', UserAuthantication , authorizeUser(['admin','moderator']) , usersCltr.list );

//
app.delete( '/api/users/:id', UserAuthantication , authorizeUser(['admin']) , usersCltr.remove );

/*Note app */
//Retrieve all notes
app.get('/api/notes', UserAuthantication, authorizeUser(['admin' , 'user']), noteCltr.list);
//Retrieve a single notes
app.get('/api/notes/:noteId', UserAuthantication , noteCltr.show);
//create a new notes
app.post('/api/notes', UserAuthantication, noteCltr.create);
//update an existing notes
app.put('/api/notes/:noteId', UserAuthantication , noteCltr.update);
//delete an notes
app.delete('/api/notes/:noteId', UserAuthantication , noteCltr.remove);

app.listen(port,()=>{
  console.log(`server is running on port ${port}`);
});