const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

function readData(file) {
    return JSON.parse(fs.readFileSync(file));
}

function writeData(file, data) {
    fs.writeFileSync(file, JSON.stringify(data));
}

app.post("/signup", (req, res) => {

    const users = readData("users.json");

    users.push(req.body);

    writeData("users.json", users);

    res.json({ message: "Signup Successful" });
});

app.post("/login", (req, res) => {

    const users = readData("users.json");

    const user = users.find(
        u => u.username === req.body.username &&
        u.password === req.body.password
    );

    if(user) {
        res.json({ message: "Login Successful" });
    } else {
        res.json({ message: "Invalid Credentials" });
    }
});

app.get("/posts", (req, res) => {

    const posts = readData("posts.json");

    res.json(posts);
});

app.post("/posts", (req, res) => {

    const posts = readData("posts.json");

    posts.push(req.body);

    writeData("posts.json", posts);

    res.json({ message: "Post Added" });
});

app.get("/comments", (req, res) => {

    const comments = readData("comments.json");

    res.json(comments);
});

app.post("/comments", (req, res) => {

    const comments = readData("comments.json");

    comments.push(req.body);

    writeData("comments.json", comments);

    res.json({ message: "Comment Added" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});