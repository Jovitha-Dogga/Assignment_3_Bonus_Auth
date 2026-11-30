const mongoose = require('mongoose');

// Fields map 1:1 to the assignment form. All required except description.
const assignmentSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  course:      { type: String, required: true },
  dueDate:     { type: String, required: true }, // "YYYY-MM-DD" (kept this as a String — Date wasn't taught)
  priority:    { type: String, required: true }, // High | Medium | Low
  status:      { type: String, required: true }, // Not Started | In Progress | Completed
  description: { type: String }
});

module.exports = mongoose.model('Assignment', assignmentSchema);
