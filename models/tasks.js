// here we define the tasks models
const mongoose = require("mongoose");
const { boolean } = require("webidl-conversions");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    completed: { type: Boolean, default: false },
    dueData: { type: Date },
    owner: {
      type: String,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Task", taskSchema);
