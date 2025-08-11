import fs from 'fs'
import imagekit from '../configs/imageKit.js';
import Blog from '../models/blog.js';
import Comment from '../models/commant.js';
import main from '../configs/gemini.js';

export const addBlog = async (req, res) => {  //API URL Added
    try {
        const {title, subtitle, description, category, isPublished} = JSON.parse(req.body.blog);
        const imagefile = req.file;

        console.log("BODY:", req.body);
        console.log("FILE:", req.file);


        //Check if all fields are presents
        if ( !title || !description || !category || !imagefile ) {
            return res.json({success: false, message: "Missing requred Fields"});
        }

        const fileBuffer = fs.readFileSync(imagefile.path)


        console.log(fileBuffer);
        

        // Upload image to imagekit 
        const responce = await imagekit.upload({
            file: fileBuffer,
            fileName: imagefile.originalname,
            folder: '/Blog'
        })

        // Optimization through imagekit URL transformation
        const optimizedImageURL = imagekit.url({
            path: responce.filePath,
            transformation: [
                {quality: 'auto'},
                {format: 'webp'},
                {width: '1080'}
            ]
        })

        const image = optimizedImageURL;

        console.log(image);
        

        await Blog.create({title, subtitle, description, category, image, isPublished})

        res.json({success: true, message: "Blog Added successfully"});
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}


export const getAllBlogs = async (req, res) => { //API URL Added
    try {
        const blogs = await Blog.find({isPublished: true})

        res.json({success: true, blogs});
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}


export const getBlogById = async (req, res) => { //API URL Added
    try {
        const {blogId} = req.params;
        const blog = await Blog.findById(blogId)

        if (!blog) {
            res.json({success: true, message: "Blog not found"});
        }

        res.json({success: true, blog});

    } catch (error) {
        res.json({success: false,  message: error.message});
    }
}


export const deleteBlogsById = async (req, res) => { //API URL Added
    try {
        const {id} = req.body;
        await Blog.findByIdAndDelete(id)

        await Comment.deleteMany({blog: id})

        res.json({success: true, message: "Blog deleted successfully"});

    } catch (error) {
        res.json({success: false,  message: error.message});
    }
}


export const togglePublish = async (req, res) => { //API URL Added
    try {
        const {id} = req.body;
        const blog = await Blog.findById(id);
        blog.isPublished = !blog.isPublished;
        await blog.save();
        res.json({success: true, message: "Blog status update"});


    } catch (error) {
        res.json({success: false, message: error.message});
    }
}


export const addComments = async (req, res) => { //API URL Added
    try {
        const {blog, name, content} = req.body;
        await Comment.create({blog, name, content} )
        res.json({success: true, message: "Comment added for review"});

    } catch (error) {
        res.json({success: false, message: error.message});
    }
}


export const getBlogComments = async (req, res) => {  //API URL Added
    try {
        const {blogId} = req.body;

        const comments = await Comment.find({blog: blogId, isApproved: true}).sort({createdAt: -1})

        res.json({success: true, comments});

    } catch (error) {
        res.json({success: false, message: error.message});
    }
}


export const generateContent = async (req, res) => { 
    try {
        const {prompt} = req.body;
        const content = await main(prompt + ' Generate a blog content for this topic in semple text formate')
        res.json({success: true, content});

    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

