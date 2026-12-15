const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const roomRoutes = require("./routes/room.router");

const app = express();
const port = process.env.PORT || 8050;
app.use(cors());
app.use(express.json());
app.use("/api", roomRoutes);

mongoose.connect(process.env.DATABASE)
    .then(() => {
        app.listen(port, () => console.log(`Server is running on port ${port}`));
    })
    .catch(() => {
        console.error("Database connection failed. Check DATABASE and MongoDB availability.");
        process.exitCode = 1;
    });
