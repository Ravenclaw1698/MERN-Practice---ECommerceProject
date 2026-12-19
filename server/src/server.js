const express = require('express');
const app = express();

app.get("/test", (req, res)=>{
    res.status(200).send({
        message: "The API is working Fine."
    });
});

app.get("/", (req, res)=>{
    res.send("Welcome to Server.");
});

app.get("/products", (req, res)=>{
    res.send("Products are Returned");
});


app.listen(3001, ()=>{
    console.log('Server is running on port https://localhost:3001');
});
