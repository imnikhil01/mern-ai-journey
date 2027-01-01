// import express framework
const express = require("express");

// create express application instance (our server)
const app = express();

// till now user can't send (POST) msg to the server as Express ignore incoming json, so ->
app.use(express.json());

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

app.post("/chat", (req, res) => {
    // grab the incoming msg unpacked by express.json()
    const payload = req.body;

    // guard against missing userID
    if (!payload || typeof payload.userId !== "string" || payload.userId.trim().length == 0) {
        return res.status(400).json({
            success: false,
            error: "unauthorized: valid userId is required."
        });
    }

    // guard against missing or non-text msg
    if (typeof payload.message !== "string") {
        return res.status(400).json({
            success: false,
            error: "invalid request: msg must be text."
        });
    }

    const cleanText = payload.message.trim();

    // guard against empty spaces or long spam
    if (cleanText.length === 0 || cleanText.length > 200) {
        return res.status(400).json({
            success: false,
            error: "message cannot be empty or longer than 200 characters."
        });
    }

    // if safe, send back ai reply
    res.json({
        success: true,
        user: payload.userId.trim(),
        promptReceived: cleanText,
        aiReply: `simulated ai response to: "${cleanText}"`
    });
});

// POST route /feedback 
app.post("/feedback", (req, res) => {
    // grab the unpackaged data    
    const payload = req.body;

    // guard 1 - rating type check
    if (!payload || typeof payload.rating !== "number") {
        return res.status(400).json({
            success: false,
            error: "rating must be a number."
        });
    }

    // guard 2 - rating range check
    if (payload.rating < 1 || payload.rating > 5) {
        return res.status(400).json({
            success: false,
            error: "rating must be between 1 and 5."
        });
    }

    // guard 3 - comment check
    if (typeof payload.comment !== "string" || payload.comment.trim().length <= 0) {
        return res.status(400).json({
            success: false,
            error: "comment cannot be empty."
        });
    }

    // if safe, respond with
    res.json({
        success: true,
        message: `thanks for rating us ${payload.rating}/5`,
        savedComment: payload.comment.trim()
    });
});

// turn server on and listen for incoming requests
app.listen(PORT, () => {
    console.log(`server is running live at http://localhost:${PORT}`);
});
