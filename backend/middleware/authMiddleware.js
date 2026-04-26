import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {

    // get the token from header
    const authHeader = req.headers.authorization;

    //check if token exists
    if(!authHeader || !authHeader.startsWith('Bearer')){
        return res.status(401)
        .json({message:"access denied. No tokens provided.",});
    };
     
    // split or extract the token from bearer
    const token = authHeader.split(" ")[1];

    //verify token
    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decode;
        next();
    }
    catch(err){
        return res.status(401).json({message: "Invalid or expired token. Please login again.",});
    }
}

export default authMiddleware;