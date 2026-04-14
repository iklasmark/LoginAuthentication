const jwt=require('jsonwebtoken');

const jwtAuthMiddleware=(req,res,next)=>{
    //check authorization in header
    const authorization=req.headers.authorization;

    if(!authorization){
        return res.status(401).json({error:"Token not found"});
    }
    
    const token=req.headers.authorization.split(' ')[1];
    if(!token){
        return res.status(401).json({error:'Token Unauthorized'});
    }

    try {
        //verify jwt
        const decoded=jwt.verify(token,process.env.SECRET_KEY);
        //attach to request user object
        req.user=decoded;
        next();
    } catch (error) {
        res.status(401).json({error:'Invalid token'});
    }
}


//generate token

const GenerateToken=(data)=>{
    return jwt.sign({data},process.env.SECRET_KEY,{expiresIn:1000});
}

module.exports={jwtAuthMiddleware,GenerateToken};