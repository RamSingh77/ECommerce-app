const express = require('express');
const connectDB = require('./db/db');
const  cookieParser = require('cookie-parser');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors({
    origin : 'http://localhost:5173/',
    methods : ['GET','POST','DELETE','PUT'],
    allowedHeaders : [
        "Content-Type",
        'Authorization',
        'Cache-Control',
        'Expries',
        'Pragma',
    ],
     credentials: true
})

);
// Middlewares
app.use(cookieParser());
app.use(express.json());

// start to server
app.listen(PORT,()=>{
   console.log(`Server is Running on port ${PORT}`)
})