import express from 'express'
import { verify } from '../middleWare/jwtVerify.js'
import { profile } from '../controllers/professorContorller.js'
export const profRoute=express.Router()
profRoute.get("/profile",verify,profile)


