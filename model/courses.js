import { db } from "./databaseConcect.js";
import { promisify } from 'util';
const dbAll=promisify(db.all.bind(db));
const dbGET=promisify(db.get.bind(db));
const dbRUN=promisify(db.run.bind(db));

export async function addCourse(data) {
    try{
const query='INSERT INTO Courses (id,title,course_no) VALUES (?,?,?)'
await dbRUN(query,data)
    }catch(err){
console.log(err)
    }
}

export async function getCourse(no) {
    try{
const query='SELECT * FROM Courses Where course_no=?'
const data= await dbGET(query,no)
return data
    }catch(err){
console.log(err)
    }
}

export  async function getAllCourses(){
    try{
const query='SELECT * FROM Courses'
const data= await dbAll(query)
return data
    }catch(err){
console.log(err)
    }
}

export async function deleteCourse(no){
   try{ 
    const query='DELETE  FROM Courses Where course_no=?'
const data=await dbRUN(query,no)

    }catch(err){
console.log(err)
    }
}