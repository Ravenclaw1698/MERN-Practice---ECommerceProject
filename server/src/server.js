const express = require('express');
const morgan = require('morgan');
const app = express();


app.use(morgan('dev'));

const isLoggedIn = (req, res, next)=>{
    const login = false;
    if(!login){
        return res.status(401).json({
            message: "Please login first."
        })
    } 
    else {
        next();
    }
}

app.get("/test", (req, res)=>{
    res.status(200).send({
        message: "The API testing is working."
    });
});

app.get("/api/user", isLoggedIn, (req, res)=>{
    res.status(200).send({
        message: "user profile is returned.."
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
