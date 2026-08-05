import jwt, { decode } from 'jsonwebtoken'


export const verify=(req,res,next) => {
    const authHeader=req.headers['authorization']
  
    const token=authHeader&&authHeader.split(' ')[1];
    
if(!token)return res.status(401).send('token input is rejected');
jwt.verify(
    token,
    process.env.ACCESS_TOKEN_SECRET,

  (err,decode)=>{
    if(err){
  if(err.name==='JsonWebTokenError'||err.name==='NotBeforeError')return res.sendStatus(403)
    if(err.name==='TokenExpiredError') return res.sendStatus(401)
      return res.sendStatus(400)
    }
  
     req.user=decode
    next()   
  }
    
)
}