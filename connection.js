const mongoose = require("mongoose");

// MongoDB connection
mongoose
  .connect("mongodb+srv://angelin:user123@app.mjnbcxb.mongodb.net/?appName=app", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
