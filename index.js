const express = require("express");
// This line imports the Express library and creates an instance of an Express application. This instance, stored in the variable app, will be used to define routes and middleware for handling HTTP requests and responses.
const app = express(); 

// This line is necessary to parse JSON data sent in the request body. 
// When a client sends a request with a JSON payload, 
// this middleware will automatically parse the JSON and make it available in req.body 
// for further processing in your route handlers.
app.use(express.json()); 
// This line is necessary to parse URL-encoded data sent in the request body, 
// which is common in form submissions. 
// By setting extended: false, we are using the built-in querystring library to parse the data, 
// which is sufficient for simple key-value pairs. 
app.use(express.urlencoded({extended: false})); 

// This line imports the API routes defined in the "routes/api.js" file and
// mounts them on the "/api" path. 
// This means that any requests made to endpoints starting with "/api" will be handled by the
// routes defined in that file.
const apiroutes = require("./routes/api");
app.use("/api", apiroutes);

// Start the server and listen on a specified port. In this case, we are using port 5004. 
// When the server starts successfully, it will log a message to the console indicating that it is running and on which port.
const PORT = 5004;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
