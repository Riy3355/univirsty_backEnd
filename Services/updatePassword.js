import bcrypt from 'bcrypt'
import { getStuByNumber,changePsw } from '../model/students.js'
import { updatePswOfProf } from '../model/professors.js'

export const updatePsw=async(type,body,psw,no)=>{
   try{
const{old,new_psw,confirm}=body
const checkPassword=await bcrypt.compare(old,psw)
if(!checkPassword)return {"massege":'the old PassWord is wrong!'}
// input validetion
if(new_psw.length>8||new_psw.length<3)return {"massege":"the new password isn`t correct!"}

if(new_psw.trim()!==new_psw)return {"massege":"the new password should without any spaces"}

if(new_psw===old)return {"massege":"the new and old Password are the same!"}

if(new_psw!==confirm)return {"massege":"the new and confirm Password aren`t the same!"}

   const encriptien=await bcrypt.hash(new_psw,10)
if(type==='student'){
await changePsw(no,encriptien)
}else if(type==='prof'){
await updatePswOfProf(no,encriptien)
}
  
   
   }catch(err){
      console.log(err)
   }

}