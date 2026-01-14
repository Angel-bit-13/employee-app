const express = require("express");
const cors = require("cors");
const BlogModel = require("./model");

const app = express();
var PORT = 3001;

app.use(express.json());
app.use(cors());

// DB connection
require("./connection");

// ➕ ADD Employee
app.post("/add", async (req, res) => {
  try {
    console.log(req.body);
    await BlogModel(req.body).save();
    res.send({ message: "Employee added" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error adding employee" });
  }
});

// 📥 GET All Employees
app.get("/view", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error fetching employees" });
  }
});

// 🗑️ DELETE Employee
app.delete("/delete/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.send({ message: "Employee deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error deleting employee" });
  }
});

// ✏️ UPDATE Employee
app.put("/update/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndUpdate(req.params.id, req.body);
    res.send({ message: "Employee updated" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error updating employee" });
  }
});

app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
