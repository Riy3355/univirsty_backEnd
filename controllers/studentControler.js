
import bcrypt from 'bcrypt'
import { getStuByNumber,changePsw } from "../model/students.js"
import {addCourses,deleteCourses,listOfCourses,checkIfExisting } from '../model/stdy.js'


export async function showIfo(req,res){
 try{
    const data =await getStuByNumber(req.user.no)
    const courses=await listOfCourses(req.user.no)
const profile={
"UserName":data.name,
"Student number": req.user.no,
"Semester":data.semaster,
"Courses":courses
}
console.log(profile)
res.sendStatus(200)
 }catch(err){
    console.log(err)
 }
}

export async function changePassword(req,res) {
   try{
     
const data=await getStuByNumber(req.user.no)
const{old,new_psw,confirm}=req.body
//check the old psw

const checkPassword=await bcrypt.compare(old,data.password)
if(!checkPassword)return res.status(401).send("the old PassWord is wrong!")


// input validetion
if(new_psw.length>8||new_psw.length<3)return res.status(400).send("the new password isn`t correct!!")

if(new_psw.trim()!==new_psw)return res.status(400).send("the new password should without any spaces")

if(new_psw===old)return res.status(400).send("the new and old Password are the same!")

if(new_psw!==confirm)return res.status(400).send("the new and confirm Password aren`t the same!")

   const encriptien=await bcrypt.hash(new_psw,10)

await changePsw(req.user.no,encriptien)

res.status(200).send("password is changet :)")
   }catch(err){
       console.log(err)
      res.sendStatus(500)
     
   }
}

export async function courses(req,res) {
   try{
const stu_no=req.user.no
const result=await listOfCourses(stu_no)
console.log(result)
res.sendStatus(200)
   }catch(err){
      console.log(err)
      res.sendStatus(500)
   }
}

export async function addCourse(req,res) {
   try{
      const stu_no=req.user.no
      const course_no=req.body.course_no
      const check=await checkIfExisting(stu_no,course_no)
      if(check)return res.status(400).send("You add this course before")
const add=await addCourses(stu_no,course_no)
if(!add)return res.sendStatus(400)
   res.sendStatus(200)
   }catch(err){
       console.log(err)
      res.status(500).send(err.code)

   }
}
export async function removeCourse(req,res) {
   try{
const stu_no=req.user.no;
const course=req.body.course_no
 const check=await checkIfExisting(stu_no,course)
      if(!check)return res.status(400).send("the course Isn`t exsists")
const result =await deleteCourses(stu_no,course)
if(!result)return res.sendStatus(400)
res.status(200).send("The course Deleted is Done");
   }catch(err){
      console.log(err)
      res.sendStatus(500)
   }
}