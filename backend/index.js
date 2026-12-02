import cors from "cors";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 4000;


// middleware
app.use(cors());
app.use(express.json());


// api routes
app.get("/", (req, res)=>{
    res.json({
        success: true,
        message: "Server is running"
    })
})


// server start
app.listen(PORT, ()=>{
    console.log(`Server running http://localhost:${PORT}`);
})