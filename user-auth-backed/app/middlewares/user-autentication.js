const jwt = require('jsonwebtoken')
const UserAuthantication = ((req,res,next)=>{
const token =req.headers['authorization'];
// used only small letter for authorization;
if(!token){
    return res.status(401).json({error:'token not provided'})
}
try{
    const tokenData = jwt.verify(token,process.env.JWS_PASSWORD);
    console.log(tokenData);
    req.userId = tokenData.userId;
    console.log(req.userId);
    req.role = tokenData.role;
    console.log(req.role);

    next();
}catch(err){
    return res.status(401).json({error:err.message})
}
})
module.exports = UserAuthantication;
// write any code
// modify req object
// end req res cycle
//call next middleware