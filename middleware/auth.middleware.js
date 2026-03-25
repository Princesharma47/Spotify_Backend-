const jwt = require("jsonwebtoken");

async function authMiddleware (req, res, next) {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message: "Unauthorized"});
    }
    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decodedToken;
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({message: "Unauthorized"});
        }
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

async function authUser(req, res, next){
    try {
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({message: "Unauthorized"});
        }
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decodedToken;
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({message: "Unauthorized"});
        }
        console.log(error);
        return res.status(500).json({message: "Internal server error"});
    }
}

module.exports = {authMiddleware, authUser  }   