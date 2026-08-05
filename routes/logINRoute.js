import express from 'express'
import path from 'path'
import { logIN } from '../controllers/logINControler.js';
export const logInRout=express.Router()

logInRout.post('/students',logIN('student'));
logInRout.post('/professors',logIN("prof"))
