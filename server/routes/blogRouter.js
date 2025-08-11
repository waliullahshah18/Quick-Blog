import express from 'express'
import { addBlog, addComments, deleteBlogsById, generateContent, getAllBlogs, getBlogById, getBlogComments, togglePublish,  } from '../controllars/blogControllar.js'
import upload from '../middleware/multer.js'
import auth from '../middleware/auth.js'

const blogRoute = express.Router()

blogRoute.post('/add', upload.single('image'), auth, addBlog); 
blogRoute.get('/all', getAllBlogs);
blogRoute.get('/:blogId', getBlogById);
blogRoute.post('/delete', auth, deleteBlogsById);
blogRoute.post('/toggle-publish', auth, togglePublish);
blogRoute.post('/add-comment', addComments);
blogRoute.post('/comments', getBlogComments); 

blogRoute.post('/genarate', auth, generateContent); 





export default blogRoute