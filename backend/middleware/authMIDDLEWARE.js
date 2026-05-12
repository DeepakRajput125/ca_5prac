const jwt = require('jsonwebtoken')

const authMiddleware = async(req , res , next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '')
        if(!token){
            return res.status(401).json({message : 'Unauthorized'})
        }
        
        const decode = jwt.verify(token, process.env.MY_SECRETE_KEY)

        req.user = decode
        next()
    } catch (error) {
        res.status(401).json({message : 'Unauthorized'})
    }
}

module.exports = authMiddleware