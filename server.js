const express = require("express");
const { connect } = require("http2");
const mongoose = require("mongoose");

const PORT = 8000;
const app = express();

mongoose.connect("mongodb+srv://global_connect:global@global-connect.3y0gikc.mongodb.net/?retryWrites=true&w=majority&appName=Global-Connect");

app.get("/", (req, res) => {
    return res.json("Hey!!, there");
})

app.listen(PORT, console.log(`Server has started on PORT ${PORT}`));