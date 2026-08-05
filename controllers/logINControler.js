
import { fileURLToPath } from 'url';
import { getStuByNumber } from "../model/students.js";
import { getProfByNumber } from '../model/professors.js';
import { setToken } from "../model/logIn.js";
import { showIfo } from "./studentControler.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


export const logIN=(type)=> async (req , res)=>{
    try{
const check=await checkData(req,type)
if(!check)return  res.status(400).send("Check your inputs!!");

const access_token=jwt.sign(
    {role:type,
     name:req.body.name,
     no:req.body.no   
    },
    process.env.ACCESS_TOKEN_SECRET,
    {expiresIn:'30m'}

)

const refresh_token=jwt.sign(
       {role:type,
     name:req.body.name,
     no:req.body.no   
    },
    process.env.REFRESH_TOKEN_SECRET,
    {expiresIn:'7d'}
)
await setToken(type,refresh_token,req.body.no)

res.cookie('refresh_token',refresh_token,{
    httpOnly:true,
    secuer:false,
    sameSite:'strict',
    maxAge:7*24*60*60*1000
    
})

 res.status(200).json({"token":access_token})

    }catch(err){
console.log(err)
    }

}

async function checkData(req,type){
try{

    const{name,no,password}=req.body
    console.log(name,no,password)
    if(!no||!name||!password)return false;
    let data={}
    if(type==='student'){
data= await getStuByNumber(no)
    }else if(type==='prof'){
         data=await getProfByNumber(no)
    }
    
   
 if(name!==data.name)return false;
 const comperPassword=await bcrypt.compare(password,data.password) 
 if(!comperPassword)return false

return true     
}catch(err){
console.log("Log in not Succsfuly")
return false
}
}