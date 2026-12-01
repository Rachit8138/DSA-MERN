![alt text](image-3.png)

![alt text](image-4.png)
![alt text](image-5.png)
we will be using figlet 
npm install figlet-inside figlet directory
you can look at simple usuage in  documentation

![alt text](image-6.png)

metdata- data about data
even if node module is deleted you can recover it with package.json
 using npm install it looks at package.json its information like its version and all and download node modules itself 

 made myproject 
 1. initilase -> npm init (it makes package.json)
 then we npm instll figlet

 new packages go to node modules and all the related information goes to package.json
 wehn we want to push code to github we don't push nodemodule only package.json


![alt text](image-7.png)
local installation is the best practice 
you can even install it in global installation 

sudochwon-R $USER/usr/local/lib/node_modules
npm install -g figlet 

when to link it from 
npm link figlet 

run it in node 
![alt text](image-8.png)












![alt text](image-35.png)
![alt text](image-36.png)

touch script.js
node script.js
node- enters node mode
.exit- exits 
![alt text](image-37.png)
![alt text](image.png)

you can share data between files using require and module.export 

between directories 


4 main functions of Express.js
1. Listen for incoming requests

2. Pass the request 

3. Match requests with routes

4. Send responses
nodemon 
npm install -g nodemon
 nodemon -v
 nodemon index.js

 ## Difference Between Library and Framework
| Library | Framework |
|---|---|
| A collection of pre-written code used to perform specific tasks. | A predefined structure used to build an entire application. |
| The developer calls the library when needed. | The framework calls the developer's code when needed. |
| Example: React, Lodash. | Example: Express.js, Django, Angular. |



![alt text](image-1.png)
1. we require express basically a function 
2. express is a function whose value is stored in app
3. app has method listen 
 listen make a webserver  which listen incoming api request when the web starts console.log is printed
server is continuously listening and will stop when ^c
 this is our server side code 
localhost:3000 our server request suitable response chiaina 

always start the server and app is listening but no response 






our server is running but our server is not sending response 

package initialise -> npm init(enter all )

npm install express

index.js acts as our server 








------------
when you want to send the respnose<br>

![alt text](image-2.png)
app.use
In Express.js, app.use() is used to register middleware in your application.

Think of middleware as a function that runs between receiving a request from the client and sending a response back to the client.
1. Basic syntax
app.use((req, res, next) => {
    console.log("Middleware executed");
    next();
});

------------------------------------

all type of request ko listens and callback is executed wheneever anytype of request 
 




