import express from 'express'
import { adminLogin, approvedCommentById, deleteCommentById, getAllBlogAdmin, getAllBlogComments, getDeshboard } from '../controllars/adminControllar.js'
import auth from '../middleware/auth.js';

const adminRoute = express.Router()

adminRoute.post('/login', adminLogin)
adminRoute.get('/comments', auth, getAllBlogComments); 
adminRoute.get('/blogs', auth, getAllBlogAdmin);
adminRoute.post('/delete-comment', auth, deleteCommentById);
adminRoute.post('/approve-comment', auth, approvedCommentById);
adminRoute.get('/dashboard', auth, getDeshboard);


export default adminRoute