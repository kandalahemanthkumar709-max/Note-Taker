const User= require('../models/user-model');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const {userLoginValidationSchema,userRegisterValidationSchema}=require('../validators/user-validator');

const usersCltr={};
usersCltr.register = async(req,res)=>{
    const body=req.body;
    // console.log('request body',body);
    const {error,value}= userRegisterValidationSchema.validate(body,{abortEarly:false});
    // console.log('validation result',error,value);
    if(error){
        // console.log('validation error',error);
        return res.status(400).json({error:error.details.map(err=>err.message)});
    }
    try{
        const userPresentWithEmail=await User.findOne({email:value.email});
        if(userPresentWithEmail){
            return res.status(400).json({error:'email already taken'});
    }else{
        const user=new User(value);
        //console.log('user after instantiation',user); 
        const salt = await bcryptjs.genSalt();
        const hashPassword = await bcryptjs.hash(value.password, salt);
        user.password = hashPassword;
        //console.log('user after updating password property',user);

        // 1st user role:"admin", but after that in put: all will be user
        const usersCount = await User.countDocuments();
        if(usersCount == 0){
            user.role = 'admin';
        }

        await user.save();
        res.status(201).json(user);
    }
        }catch(err){
           console.log(err.message);
           res.status(500).json({error:'something went wrong!!!'});
        }
}

usersCltr.login = async (req,res)=>{
    const body = req.body;
    // console.log('request body',body);
    const {error,value} = userLoginValidationSchema.validate(body,{abortEarly:false});
    if(error){
        return res.status(400).json({error:error.details.map(err => err.message)});
    }
    const userPresent = await User.findOne({ email:value.email});
    if(!userPresent){
        return res.status(400).json({error:'invalid email'});
    }
   /*
    let isPasswordMatch = false;
    const extractSalt = bcryptjs.getSalt(userPresent.password);
    const newHashPassword = await bcryptjs.hash(value.password,extractSalt);
    if(newHashPassword == userPresent.password){
    isPasswordMatch = true;
    }
   */
    const isPasswordMatch = await bcryptjs.compare(value.password,userPresent.password);
    
    if(!isPasswordMatch){
        return res.status(400).json({error:'invalid password'})
    }
    // generate a jwt & sent jwt
    const tokenData = { userId: userPresent._id, role:userPresent.role };
    const token = jwt.sign(tokenData,process.env.JWS_PASSWORD, { expiresIn : "7d"});
    res.json({token:token});
}
usersCltr.account = async (req,res)=>{
    try{
        const user = await User.findById(req.userId).select('-password');
        res.json(user);
    }catch(err){
        console.log(err);
        res.status(500).json({error:"something went worng"})
    }
}
usersCltr.list = async (req,res) =>{
    try{
    const users = await User.find();
    res.json(users);
    }catch(err){
        console.log(err);
        res.status(500).json({err:'something went worng'})
    }
}

// delete
usersCltr.remove = async (req,res) =>{
    const id = req.params.id;
    if(id == req.userId){
        return res.status(400).json({error:'admin cannot delete his own account'});
    }
    try{
      const user = await User.findByIdAndDelete(id);
      if(!user){
        return res.status(404).json({})
      }
      res.json(user);
    }catch(err){
        console.log(err);
        res.status(500).json({error:'something went worng!!!'})
    }
}
module.exports = usersCltr;