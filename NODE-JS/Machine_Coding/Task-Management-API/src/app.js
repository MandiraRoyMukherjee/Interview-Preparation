const express = require('express');
const app = express();
const authRoutes = require("./routes/authRoutes");

const taskRoutes = require("./routes/taskRoutes");

app.use(express.json());


app.get('/', (req, res) => {
    res.send('Welcome to Task Management API');
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);


app.get("/test", (req, res) => {
   res.send("Test route working");
});
module.exports = app;