const connectDB = require("./config/dbconfig");
const express = require("express");
const http = require("http");
const userroutes= require("./routes/userroutes");
const cors = require('cors')
connectDB();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/home', userroutes);
const PORT = 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));