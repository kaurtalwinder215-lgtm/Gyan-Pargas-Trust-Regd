const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  time: { type: String, required: true },
  expectedAttendees: { type: String, required: true },

  image: { type: String },
});
module.exports = mongoose.model("Student", studentSchema);
