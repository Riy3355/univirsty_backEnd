import bcrypt from 'bcrypt'
import { getProfByNumber,addCourseProf,deleteCourse,getProfCourses } from '../model/professors.js'
import { updatePsw } from '../Services/updatePassword.js'

export async function profile(req,res) {
    try{
        const profNo=req.user.no
const data=await getProfByNumber(profNo)
const courses=await getProfCourses(profNo)
const info={
    "Name":data.name,
    "ProfessorNo":data.professor_no,
    "Courses":courses
}
console.log(info)
res.sendStatus(200)
    }catch(err){
        console.log(err)
        res.senStatus(500)
    }
    
}



export async function changePassword(req,res) {
    try{
const data=await getProfByNumber(req.user.no)
await updatePsw('prof',req.body,data.password,req.user.no)
res.sendStatus(200)
    }catch(err){
console.log(err)
res.sendStatus(500)
    }
}

export async function showCourses(req,res) {
    try{
        const no=req.user.no
        const data =await getProfCourses(no)
        if(data.length<1)return res.status(400).send("You do not have any training courses.")
        console.log(data)   
 res.sendStatus(200)    
    }catch(err){
        res.senStatus(500)
    }
}

export async function addCourse(req,res) {
    try{
const prof=req.user.no
const coueseNo=req.body.no
const result=await addCourseProf(prof,coueseNo)

if(!result) return res.status(400).send("the course is exsisting!!")  
 res.status(200).send("Successfully added.")    
    }catch(err){
 res.status(500).send("err from server!")
    }
}

export async function removeCourse(req,res) {
    try{
const profNo=req.user.no
const courseNo=req.body.no
const check=await deleteCourse(profNo,courseNo)
if(!check)return res.status(400).send("the course isn`t exsisting!!")
     res.status(200).send("Successfully deleted.")  
    }catch(err){
res.sendStatus(500);
    }
}

export async function addMark(req,res) {
    try{
const {stuNo,courseNo}=req.body


    }catch(err){

    }
}