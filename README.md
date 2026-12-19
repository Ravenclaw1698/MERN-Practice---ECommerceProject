# Commerce Project - MERN Stack Project Practice 

## Environment Setup Done

## Express Server Setup
   1. npm init -y
   2. npm install express

## HTTP Request and Response :
   Methods: GET, POST, PUT, DELETE
   HTTP headers : content type, cookies
   body - data

  |client| ----HTTP Request---> |server| <br>
          <---HTTP Response--- 

          status code - 200 , 404, 500, 400
          HTTP headers - cookies
          body - json , HTML data

## Nodemon and Morgan Package
   Save as devDependencies: 
   1. npm install --save-dev nodemon 
   2. npm install --save-dev morgan

## API Testing using Postman
 PUT, POST, GET , DELETE

## Middleware
   |client| ---/profile---> |server| <br>

   |client| ---/profile---> |isLoggedIn| ---> |server| <br>
                                  "|" <br>
                                   ^  <br>
                             Middleware <br>
              (req, res, next)              
              
                             