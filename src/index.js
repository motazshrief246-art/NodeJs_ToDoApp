// ============================================================================
// index.js - Application entry point
// Flow: Config -> Imports -> DB connection -> App -> Middleware -> Routes -> Start
// ============================================================================

// ----------------------------------------------------------------------------
// 1. Environment configuration
// Loaded first so process.env is available to all modules below.
// Install: npm install dotenv
// ----------------------------------------------------------------------------
require("dotenv").config();

// ----------------------------------------------------------------------------
// 2. Imports
// ----------------------------------------------------------------------------
// Third-party packages
const express = require("express"); // Web framework (npm install express)
const mongoose = require("mongoose"); // MongoDB object modeling (npm install mongoose)

// cons
const cors = require("cors"); 

// Local modules
const math = require("./math"); // Math helper functions
const todosRoutes = require("./routes/todos"); // Todos route handlers

// ----------------------------------------------------------------------------
// 3. Constants
// ----------------------------------------------------------------------------
const port = process.env.PORT; // Defined in .env

// ----------------------------------------------------------------------------
// 4. Math module demo
// ----------------------------------------------------------------------------
const resultadd = math.add(9, 3);
// console.log(`The result of adding 9 and 3 is: ${resultadd}`);

const resultSubtract = math.subtract(10, 4);
// console.log(`The result of subtracting 4 from 10 is: ${resultSubtract}`);

// ----------------------------------------------------------------------------
// 5. Database connection
// Asynchronous: the rest of the file keeps running while Mongoose connects.
// ----------------------------------------------------------------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB successfully!");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

// ----------------------------------------------------------------------------
// 6. Express application setup
// ----------------------------------------------------------------------------
const app = express();
app.use(cors()); 
console.log("Express loaded successfully!");

// ----------------------------------------------------------------------------
// 7. Middleware (runs in the order registered)
// ----------------------------------------------------------------------------
// Parse incoming JSON request bodies into req.body
app.use(express.json());

// Logger: print the method and URL of each incoming request
app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next(); // Pass control to the next middleware or route
});

// ----------------------------------------------------------------------------
// 8. Routes
// ----------------------------------------------------------------------------
// All todos endpoints are served under the /NodeJs base path
app.use("/NodeJs", todosRoutes);

// ----------------------------------------------------------------------------


app.use(cors());
// Sample inline endpoints (disabled, kept for reference)
// Pattern: app.METHOD(path, handler). Handlers usually live in separate files.
// ----------------------------------------------------------------------------
// app.get("/getByid/:id", (req, res) => {   // Path , Handler(To be Stored in handlers files)
//   // res.send("Hello World! Server is Now Working on Http request GET /send");
//   const ID = req.params.id;
//   res.json({ message: "Hello World! Server is Now Working on Http request GET /send" + "ID: " + ID});
// });

// app.post("/post/new", (req, res) => {
//   const title = req.body.title;
//   res.status(201).json({ message: "Hello World! Server is Now Working on Http request POST /post" + "Title: " + title});
// })

// ----------------------------------------------------------------------------
// 9. Start the server
// Listens on PORT from .env (e.g. 5000).
// CAP analogy: similar to `cds serve`. `cds watch` also restarts on changes.
// ----------------------------------------------------------------------------
app.listen(port, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
