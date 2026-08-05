import express from 'express'
import path from 'node:path'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import { checkAdmin } from './scripts/createAdmin.js'
import { adminRout } from './routes/Adminrouts.js'
import { logInRout } from './routes/logINRoute.js'
import { stuRout } from './routes/studentRouts.js'
import { profRoute } from './routes/professorRouts.js'
const app=express()
const PORT=3000

dotenv.config()

//middelWahere
app.use(express.json());
app.use(cookieParser())

//check if any Admin 
checkAdmin()

//routs
app.get('/',(req,res)=>{
    res.send("Hello in my server")
   res.setHeader()
   
})



app.use('/admin',adminRout)

app.use('/login',logInRout)

app.use('/student',stuRout)

app.use('/professor',profRoute)

app.listen(PORT,()=>{
    console.log(`serever work in PORT ${PORT}`)
})
