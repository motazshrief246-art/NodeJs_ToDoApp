const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const { update , postNew, getall, getbyID} = require("../controllers/toDo.controller");

// Import the ToDo model
const ToDoModel = require("../models/ToDo");

// ============================================================
// CREATE: Add a new ToDo item
// Method: POST
// Endpoint: /post/new
router.post("/post/new", postNew);
// ============================================================

// ============================================================
// READ: Retrieve all ToDo items
// Method: GET
// Endpoint: /get/all
router.get("/get/all", getall);
// ============================================================

// ============================================================
// READ: Retrieve a ToDo item by ID
// Method: GET
// Endpoint: /getbyID/:id
router.get("/getbyID/:id", getbyID);
// ============================================================

// ============================================================
// UPDATE: Modify an existing ToDo item by ID
// Method: PUT
// Endpoint: /update/:id
router.put("/update/:id", update);
// ============================================================

// ============================================================
// EXPORT: Make the router available to the main application
// ============================================================
module.exports = router;
