const mongoose = require("mongoose");

const todoSchedma = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    details: {
      type: String,
    },
    time: {
      type: Date,
      default: Date.now,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamp: true },
);

const TodoModel = mongoose.model("Todo", todoSchedma);
module.exports = TodoModel;
