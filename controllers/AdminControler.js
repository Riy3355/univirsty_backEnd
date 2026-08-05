
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt'
import { addStudents,getStuByNumber,getAllStu,removeStu} from "../model/students.js";
import { InsertProfessor,getProfByNumber,getAllProf,removeProf} from "../model/professors.js";
import{addCourse,getCourse,getAllCourses, deleteCourse} from'../model/courses.js'
import {prettyLog} from '../view/interface.js'




//add new Student
export const creatstudents=async (req,res)=>{
    try{


const {name,student_no,password,semaster}=req.body

if(!name||!student_no||!password||!semaster)return res.sendStatus(404).send("Check your inputs!!");

const encryption=await bcrypt.hash(password,10)
const id=uuidv4()
const role='student'
const data=[id,name,student_no,encryption,semaster,role];
await addStudents(data)
res.sendStatus(200)
    }catch(err){
        res.sendStatus(500)
        console.log(err)
    }


}
//add new Professor

export const addProfessor=async(req,res)=>{
    const name=req.body.name;
    const professor_no=req.body.professor_no
    const password =req.body.password

    if(!name||!professor_no||!password)return res.sendStatus(404).send("Check your inputs!!");
    try{
const encryption=await bcrypt.hash(password,10)
const id=uuidv4()
const data=[id,name,professor_no,encryption]
await InsertProfessor(data)
res.sendStatus(200)
    }catch(err){
        res.sendStatus(500)
        console.log(err)
    }
}

// addNewCourse
export const addnewCourse=async (req,res)=> {
        const title=req.body.title;
    const course_no=req.body.course_no
    if(!title||!course_no)return res.sendStatus(400).send("Check your inputs!!");
    try{

const id=uuidv4()
const data=[id,title,course_no]
await addCourse(data)
res.sendStatus(200)
    }catch(err){
        res.sendStatus(500)
        console.log(err)
    }
}

// displayInfo of user

export const displaySpeciality= (type) => async (req,res)=>{
    try{

const {no}=req.query;

switch(type){
    case 'stu':
        const stu = await getStuByNumber(no)
        prettyLog('Student',stu)

    break;
    case 'prof' :
        const prof=await getProfByNumber(no)
        prettyLog('Professor',prof)
        
    break;        
    case 'course':
    const course_data=await getCourse(no)
    prettyLog("Courses",course_data)
    break;
}


res.sendStatus(200)

    }catch(err){
res.sendStatus(500)
    }
}

//display All users

export const displayAllUsers =(type) => async (req,res)=>{
try{

switch(type){
    case 'stu':
        const stu = await getAllStu()
        prettyLog('Student',stu)
    break;
    case 'prof' :
        const prof=await getAllProf()
        prettyLog('Professor',prof)
        
    break;        
      case 'course':
    const courses_data=await getAllCourses()
    prettyLog('Courses',courses_data)
    break;
}

res.sendStatus(200)

}catch(err){
res.sendStatus(500)
}
}

// remove user

export const remove = (type) => async (req,res)=>{
    try{
const{no}=req.query


switch(type){
    case 'stu':
       await removeStu(no)


    break;
    case 'prof' :
       await removeProf(no)

    break; 
    case 'course':
        await deleteCourse(no)
    break;           
}
res.sendStatus(200)
    }catch(err){
res.sendStatus(500)
    }
}