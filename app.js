const express = require("express");
const app = express();
const PORT = 8000;


app.use(express.urlencoded({ extended: false }));

app.get("/form", (req, res) => {
    res.send(`
        <form action="/submit" method="POST">
            <input type="text" name="username" placeholder="Enter your name" />
            <button type="submit">Submit</button>
        </form>
    `);
});


app.post("/submit", (req, res) => {
    const username = req.body.username;
    console.log("Received username:", username);
    res.send(`<h1>Hello, ${username}!</h1>`);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
