// here authorizweUser is HOF, HOF are functions which takes another function as argument or return a function as a value
const authorizeUser = (permittedRole) =>{
    return (req,res,next) =>{
        if(permittedRole.includes(req.role)){
            next();
        } else{
            res.status(403).json({error:'Access Denied.'})
        }
    }
}

module.exports = authorizeUser;