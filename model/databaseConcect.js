import sqlite3 from 'sqlite3'
import path from 'path'
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

const sqlite=sqlite3.verbose()

export const db=new sqlite.Database(path.join(__dirname,'..','data','unvirsty.db'),(err)=>{
if(err){
    console.log("ERROR in conect to database",err.message)
}else{
    console.log('you conect now to database sqlite3')
}
})