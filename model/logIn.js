import { db } from "./databaseConcect.js";
import path from 'path'
import { fileURLToPath } from 'url';
import { promisify } from 'util';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbAll=promisify(db.all.bind(db));
const dbGET=promisify(db.get.bind(db));
const dbRUN=promisify(db.run.bind(db));

export async function setToken(type,token,no) {
    try{
if(type==='student'){
    const query='UPDATE Students Set token = ? WHERE student_no=?'
   await dbRUN(query,token,no)
}
    }catch (err){

    }
}

export async function getToken(type,no) {
    try{
if(type==='student'){
    const query='SELECT token FROM Students WHERE student_no=?'
    const data=await dbGET(query,no)
    return data.token
}
    }catch(err){
console.log(err)
    }
    
}