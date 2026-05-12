const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const userRoutes = require("./routes/userRoutes");
const aiRoutes = require("./routes/ai.routes");
const startRoute = require("./routes/start.route");
const path = require("path");

const app = express();

// middlewares
app.use(express.json());
app.use(express.static("public"));
app.use(cors());
app.use(morgan("dev"));

// routes
app.use("/", startRoute)
app.use("/ai", aiRoutes);
app.use("/api", startRoute);

app.get("name", (req,res)=>{
   res.send(path.join(__dirname,".." , "/public/index.html"));
})

module.exports = app;
