import { db } from "./databaseConcect.js";
import path from 'path'
import { fileURLToPath } from 'url';

import { promisify } from 'util';
import { updatePsw } from "../Services/updatePassword.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)
const dbAll=promisify(db.all.bind(db));
const dbGET=promisify(db.get.bind(db));
const dbRUN=promisify(db.run.bind(db));

export async function InsertProfessor(data) {
    try{
        const query='INSERT INTO Professors (ID,name,professor_no,password) VALUES (?,?,?,?)'
await dbRUN(query,data)
    }catch(err){
        if(err.code==='SQLITE_CONSTRAINT'){
            console.log('check your inputs');
        }else{
console.log(err)
 throw err
        }
        
    }
}

export async function getProfByNumber(no){
    try{
        const query='SELECT * FROM Professors WHERE professor_no=?'
        const prof=await dbGET(query,no)
 
        return prof;
    }catch(err){
console.log(err)
 throw err
    }
}

export async function getAllProf() {
    try{
const query='SELECT * FROM Professors'
const data =await dbAll(query)
return data
    }catch(err){
          
console.log(err)
 throw err
    }
}

export async function removeProf(no) {
    try{
const query='DELETE FROM Professors WHERE professor_no=?'
await dbRUN(query,no)
    }catch(err){
           throw err
console.log("DELETE Is field")
    }
}

export async function getProfCourses(profNo) {
    try{
const query=`SELECT title FROM Courses WHERE professor_id=(
SELECT ID FROM Professors WHERE professor_no=?
)`
const data = await dbAll(query,profNo)
return data
    }catch(err){
        console.log(err)
        throw err
    }
    
}
export async function updatePswOfProf(no,psw) {
    try{
    const query=`UPDATE Professors SET password = ? WHERE professor_no=? `
    await dbRUN(query,[psw,no])
    }catch(err){
        throw err
    }

} 

export async function checkIfExisting(profNo,course_no){
    try{
const query=`SELECT professor_id FROM Courses WHERE course_no=? `

const max=`SELECT count(professor_id) as max_Limit FROM Courses WHERE professor_id=(
SELECT ID FROM Professors WHERE professor_no=?
)`

const check=await dbGET(query,course_no)
const maxlimite=await dbGET(max,profNo)
if(check.professor_id===null&&maxlimite.max_Limit<=2){
    return true
}else {
    return false
}
    }catch(err){
console.log(err)
        return false
    }
}

export async function addCourseProf(profNo,courseNo){
try{
    const check=await checkIfExisting(profNo,courseNo)
    
  
    if(!check)return false
const query=`UPDATE Courses SET professor_id = 
(SELECT ID FROM Professors Where professor_no=?) 
WHERE course_no=?`
await dbRUN(query,[profNo,courseNo])
return true
}catch(err){
console.log(err)
        return false
}
    
}

export async function deleteCourse(profNo,courseNo){
    try{
        const check=await checkIfExisting(profNo,courseNo)
        if(check)return false
        const query=`UPDATE Courses SET professor_id = NULL WHERE course_no=?`
        await dbRUN(query,courseNo)
        return true
        
    }catch(err){
        console.log(err)
        return false
    }
} 

export async function printClass(stuNo,coursNo,profNo) {
    const query=`SELECT name,title FROM Students,Courses`
}

export async function addMarks(stuNo,coursNo,profNo) {
    
}