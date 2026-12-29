const mongoose = require("mongoose");

// Define the ToDo schema

const ToDoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      notEmpty: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    description: {
      type: String,
      required: false,
      // Allow any type of data for description
    },
  },
  {
    timestamps: true,
  },
);

// Create the ToDo model based on the schema
const ToDoModel = mongoose.model("ToDo", ToDoSchema);

// Export the ToDo model for use in other parts of the application
module.exports = ToDoModel;