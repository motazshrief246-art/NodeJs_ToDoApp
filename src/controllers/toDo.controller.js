const ToDoModel = require("../models/ToDo");
const mongoose = require("mongoose"); // MongoDB object modeling (npm install mongoose)

const update = async (req, res) => {
  try {
    // Extract the ID and update fields from the request
    const { id } = req.params;
    const { title, completed } = req.body;

    // Validate the MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        message: "Invalid ID format.",
      });
    }

    // Prepare the update object
    const updates = {};

    // Add the title to the update object if provided
    if (title !== undefined) {
      updates.title = typeof title === "string" ? title.trim() : title;
    }

    // Validate and add the completed field if provided
    if (completed !== undefined) {
      if (typeof completed !== "boolean") {
        return res.status(404).json({
          message: "Check Boolean Fields",
        });
      }

      updates.completed = completed;
    }

    // Update the ToDo item and return the updated document
    const updatedToDo = await ToDoModel.findByIdAndUpdate(id, updates, {
      returnDocument: "after",
    });

    // Check whether the requested item exists
    if (!updatedToDo) {
      return res.status(404).json({
        message: "ToDo item not found.",
      });
    }

    // Return the updated ToDo item
    res.status(200).json({
      message: "ToDo item updated successfully.",
      data: updatedToDo,
    });
  } catch (error) {
    console.error("Error updating ToDo item:", error);

    res.status(500).json({
      message: "Internal server error.",
    });
  }
};
const getbyID = async (req, res) => {
  try {
    // Extract the ToDo ID from the URL parameters
    const { id } = req.params;

    // Validate the MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.log("Invalid ID format:", id);

      return res.status(400).json({
        message: "Invalid ID format.",
      });
    }

    // Find the ToDo item using its ID
    const returnedID = await ToDoModel.findById(id);

    // Check whether the requested item exists
    if (!returnedID) {
      return res.status(404).json({
        message: "ToDo item not found.",
      });
    }

    // Return the retrieved ToDo item
    res.status(200).json({
      message: "ToDo item found successfully.",
      data: returnedID,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal server error.",
    });
  }
};
const getall = async (req, res) => {
  try {
    // Retrieve all ToDo items, ordered by creation date (newest first)
    const myToDos = await ToDoModel.find().sort({ createdAt: -1 });

    // Check whether any ToDo items were found
    if (!myToDos || myToDos.length === 0) {
      return res.status(404).json({
        message: "No ToDo items found.",
      });
    }

    // Return the retrieved ToDo items
    res.status(200).json(myToDos);
  } catch (error) {
    console.error("Error fetching ToDo items:", error);

    res.status(500).json({
      message: "Internal server error.",
    });
  }
};
const postNew = async (req, res) => {
  try {
    // Extract the required fields from the request body
    const { title, completed } = req.body;

    // Validate the title field
    if (!title || !title.trim() === "") {
      return res.status(400).json({
        message: "Title is required.",
      });
    }

    // Create a new ToDo document
    const newToDo = new ToDoModel({
      title: title.trim(),
      completed: completed === true,
    });

    // Save the document to MongoDB
    const savedToDo = await newToDo.save();

    // Return the newly created ToDo item
    res.status(200).json(savedToDo);
  } catch (error) {
    console.error("Error creating ToDo:", error);

    res.status(500).json({
      message: "Internal server error.",
    });
  }
};

module.exports = {
  update,
  getbyID,
  getall,
  postNew,
};
