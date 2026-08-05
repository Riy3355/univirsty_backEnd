import bcrypt from 'bcrypt'
import { getProfByNumber } from '../model/professors.js'
export async function profile(req,res) {
    try{
        const profNo=req.user.no
const data=await getProfByNumber(profNo)
const info={
    "Name":data.name,
    "ProfessorNo":data.professor_no
}
console.log(info)
res.sendStatus(200)
    }catch(err){
        console.log(err)
        res.senStatus(500)
    }
    
}