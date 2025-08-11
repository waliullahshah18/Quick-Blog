import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectBD from './configs/db.js'
import adminRoute from './routes/adminRoutes.js';
import blogRoute from './routes/blogRouter.js';


const app = express();

await connectBD();

//Middlewares 
app.use(cors());
app.use(express.json());

const Port = process.env.PORT || 3000;

//routs
app.get('/', (req, res)=> res.send('API is Working'));
app.use('/api/admin', adminRoute)
app.use('/api/blog', blogRoute)


app.listen(Port, ()=>{
    console.log(`surver is running on http://localhost:${Port}`);
    
})

export default app;