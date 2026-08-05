import { db } from "./databaseConcect.js";
import path from 'path'
import { fileURLToPath } from 'url';

import { promisify } from 'util';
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
    }
}

export async function getAllProf() {
    try{
const query='SELECT * FROM Professors'
const data =await dbAll(query)
return data
    }catch(err){
console.log(err)
    }
}

export async function removeProf(no) {
    try{
const query='DELETE FROM Professors WHERE professor_no=?'
await dbRUN(query,no)
    }catch(err){
console.log("DELETE Is field")
    }
}