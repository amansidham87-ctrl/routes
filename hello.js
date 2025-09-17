const express = require("express");
const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: false }));


app.use("/addcourse", (req, res, next) => {
    res.send("<form action='/course' method='post'><input type='text' name='title'><button type='submit'>Add Course</button></form>");
});
app.get("/course", (req, res, next) => {
    res.send("<h1>Using GET Method</h1>Welcome to the course page");
});

app.post("/course", (req, res, next) => {
    console.log(req.body);  
    res.send("<h1>Using POST Method</h1>Course added successfully");
});


app.use("/", (req, res, next) => {
    res.redirect("/addcourse");
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
