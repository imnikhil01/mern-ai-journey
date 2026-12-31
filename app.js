// import express framework
const express = require("express");

// create express application instance (our server)
const app = express();

// choose port number (door no. on laptop)
const PORT = 3000;

// create a route (what happens when someone visits the home url '/')
app.get("/", (req, res) => {
    res.json({
        status: "online",
        message: "welcome to nikhil's mern + ai backend server!"
    });
});

// second door (/health)
app.get("/health", (req, res) => {
    res.json({ status: "healthy"});
});

// another door (/about)
app.get("/about", (req, res) => {
    res.json({
        developer: "nikhil",
        stack: "mern + ai",
        day: 2
    });
});

// turn server on and listen for incoming requests
app.listen(PORT, () => {
    console.log('server is running live at http://localhost:${PORT}');
});
