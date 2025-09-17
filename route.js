const express=require("express");
const app=express();

const PORT=5000;

app.use(express.urlencoded({ extended: false }));




app.get("/",(req,res,next)=>{
    res.send('<h1>hello home page<h1/>');

});

app.get('/about',(req,res,next)=>{
    res.send('<h1>welcome to about page<h1/>');

});

app.get('/contact',(req,res,next)=>{
    res.send('<h1>welcome to contact page<h1/>');
});

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});