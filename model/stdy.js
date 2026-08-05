import { assert } from "console";
import { db } from "./databaseConcect.js";
import { promisify } from 'util';
const dbAll=promisify(db.all.bind(db));
const dbGET=promisify(db.get.bind(db));
const dbRUN=promisify(db.run.bind(db));

export async function restOfCourses(no) {
    try{
const query='SELECT courseID FROM study WHERE stuID=(SELECT ID FROM Students WHERE student_no = ?)'
const data=await dbGET(query,no)
if(data===undefined) {
    const query2='SELECT title FROM courses'
    const result=await dbAll(query2)

    return result

}
const query2='SELECT title FROM courses WHERE ID != ?'

const result=await dbGET(query2,data.courseID)

return result

    }catch(err){
console.log(err)
    }
}

export async function listOfCourses(no) {
    try{
const query=`SELECT title FROM Courses WHERE ID IN(
SELECT courseID FROM study WHERE stuID=(
SELECT ID FROM Students WHERE student_no=?
)
)`
const data = await dbAll(query,no)
console.log(data)
return data
    }catch(Err){
        console.log(Err)
    }
}
//
export async function addCourses(stu_no,course_no){
    try{
        //check the max courses
const query_count='SELECT count(courseID) FROM study WHERE stuID =(SELECT ID FROM Students WHERE student_no = ?)'
const counts=dbGET(query_count,stu_no)
if(counts>5){
    console.log('you have Max of courses');
    return false;
}



const query_add=`INSERT INTO study (stuID,courseID)
 SELECT Students.ID,Courses.ID
 FROM Students,Courses
WHERE student_no=? AND course_no=?`
await dbRUN(query_add,stu_no,course_no)
return true
    }catch(err){
        console.log(err)
    }
}

export async function deleteCourses(stu_no,course_no){
 try{
const check_query=`SELECT * FROM study WHERE stuId=(SELECT ID FROM Students WHERE student_no=?)  `
  const checkData=await dbAll(check_query,stu_no)

  if(checkData.length<=3)return false

const query=`DELETE FROM study WHERE stuID = (SELECT ID FROM Students WHERE student_no=?)
 AND courseID=(SELECT ID FROM Courses WHERE course_no=?)`
const result=await dbRUN(query,[stu_no,course_no])
return true
 } catch(err){
console.log(err);
 }
    

}