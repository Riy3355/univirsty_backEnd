import { db } from "./databaseConcect.js";
import { promisify } from 'util';
const dbAll=promisify(db.all.bind(db));
const dbGET=promisify(db.get.bind(db));
const dbRUN=promisify(db.run.bind(db));

export async function addStudents(data) {
    try{

    const query='INSERT INTO Students (ID,name,student_no,password,semaster,role)  VALUES (?,?,?,?,?,?)';
    await dbRUN(query,data);
    }catch(err){
        if(err.code==="SQLITE_CONSTRAINT"){
            console.log('check your Student Number')
        }else{
 console.log(err)
        }
       
    }
   
}

export async function getStuByNumber(data){
try{
const query='SELECT * FROM Students WHERE student_no=?'
const stu=await dbGET(query,data)
console.log(stu.name)
return stu
} catch(err){
    console.log("Not Found")
}   
}
 export async function getAllStu() {
    try{
const query='SELECT * FROM Students'
const data=await dbAll(query)
return data
    }catch(err){
console.log(err)
    }
 }

 export async function removeStu(stu_no) {
    try{
const query='DELETE FROM Students WHERE student_no=?'
await dbRUN(query,stu_no);
console.log('stu is removed')
    }catch(err){
console.log(err);
    }
 }

 export async function changePsw(no,newPsw) {
    try{
const query='UPDATE Students SET password=? WHERE student_no=?'
await dbRUN(query,newPsw,no)
console.log("password is changet")
    }catch(err){
console.log(err)
    }
 } 