import express from 'express'
import path from 'path'
import { verify } from '../middleWare/jwtVerify.js'
import { showIfo,changePassword,addCourse,courses,removeCourse } from '../controllers/studentControler.js'
export const stuRout=express.Router()
//prfile
stuRout.get('/profile',verify,showIfo)
stuRout.put('/profile/password',verify,changePassword)

//maneg Courses
stuRout.get('/courses',verify,courses)
stuRout.post('/courses',verify,addCourse)
stuRout.delete('/courses',verify,removeCourse)