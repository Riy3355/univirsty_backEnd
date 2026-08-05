
import path from 'node:path'
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt'
import { promisify } from 'util';
import {db} from'../model/databaseConcect.js'
 const querey='SELECT * from Admin';
const dbAll=promisify(db.all.bind(db));
const dbGET=promisify(db.get.bind(db));
const dbRUN=promisify(db.run.bind(db));

export async function checkAdmin(){
    try{
const row=await dbAll(querey,[])

if(row.length<1){
await addAdmin(dbRUN)
}else{
    console.log(`we found Admin`)
}
    }catch(err){
        console.log(err)
    }
}

async function addAdmin(dbRUN){

    try{
    const id=uuidv4()
    const name='superAdmin'
    const password='super3355'
    const creption=await bcrypt.hash(password,10)
const querey=`INSERT INTO Admin (ID,name,password) VALUES (?,?,?)`;
await dbRUN(querey,[id,name,creption])
    }catch(err){
console.log(err)
    }
}