const mongoose = require("mongoose");

// Schema
const schema = mongoose.Schema({
  EmpName: String,
  designation: String,
  empId: String,
  img_url: String,
});

// Model
const BlogModel = mongoose.model("employee", schema);

module.exports = BlogModel;
