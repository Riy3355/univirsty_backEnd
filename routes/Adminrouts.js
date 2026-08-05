import express from 'express'
import path from 'path'
import {creatstudents,displaySpeciality,displayAllUsers,remove,addProfessor,addnewCourse} from '../controllers/AdminControler.js'
export const adminRout=express.Router()

//mange Students
adminRout.post('/students',creatstudents)
adminRout.get('/students',displayAllUsers('stu'))
adminRout.get('/students/stu',displaySpeciality('stu'))
adminRout.delete('/students/stu',remove('stu'))

//mange Professors
adminRout.post('/professors',addProfessor)
adminRout.get('/professors',displayAllUsers('prof'))
adminRout.get('/professors/prof',displaySpeciality('prof'))
adminRout.delete('/professors/prof',remove('prof'))

//mangeCourses
adminRout.post('/courses',addnewCourse)
adminRout.get('/courses',displayAllUsers('course'))
adminRout.get('/courses/course',displaySpeciality('course'))
adminRout.delete('/courses/course',remove('course'))
