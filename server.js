const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();

app.use(express.json());
app.use("/api/courses", courseRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Page not found" });
});

const PORT = 5000;
const uri = process.env.MONGO_URI;

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Successful Connection to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();
