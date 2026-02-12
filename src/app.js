import express from "express";
import fs from "fs";

const app = express();

app.use("/test",(req,res) => {
    fs.readFile("src/dummy.text","utf8",(err,data) => {
        if(err) {
            res.status(500).send("Error reading file");
        }
        res.send(data);
    })
    // res.send("Hello World");
})

app.listen(5000,() => {
    console.log("Server is running on port 5000");
})