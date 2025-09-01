const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()
const app  = express()

// i will create a ejs view for  tracking the progress 

const fs = require('fs')
const path = require('path')
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname ,'public')));



const tasksRoute = require("./routes/tasks");
app.use("/api/tasks", tasksRoute);


app.use(cors())

const PORT = process.env.PORT || 5000 ;

app.get("/" ,(req,res) => {
    res.render("dashboard")
})
app.post("/creation" ,async (req, res)=>{

  res.render("creation")
})

app.post("/history" ,async (req, res)=>{

  res.render("history")
})
app.post("/timeline" , async(req, res)=>{

  res.render("timeline")
})

// connecting mongoose to backend 
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected "))
.catch(err => console.error("MongoDB connection error ", err));


app.listen(PORT ,()=>{
    console.log(`server running on port ${PORT}`)
})