import {Router } from 'express'
import { uploadImage } from '../controllers/uploadController.js'
import upload from '../middlewares/uploadMiddleware.js'


export const imageRouter = Router()

imageRouter.post("/upload", upload.single("file"), uploadImage)