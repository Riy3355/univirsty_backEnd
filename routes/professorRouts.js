import express from 'express'
import { verify } from '../middleWare/jwtVerify.js'
import { profile,changePassword,addCourse ,removeCourse,showCourses} from '../controllers/professorContorller.js'
export const profRoute=express.Router()
//prfile
profRoute.get("/profile",verify,profile)
profRoute.put('/profile/password',verify,changePassword)

//maneg Courses
profRoute.get('/courses',verify,showCourses)
profRoute.post('/courses',verify,addCourse)
profRoute.delete('/courses',verify,removeCourse)

profRoute.post('/courses/class',verify)
