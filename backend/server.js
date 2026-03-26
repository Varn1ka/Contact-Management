const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));


const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String
});
const Contact = mongoose.model("Contact", contactSchema);

// CRUD API routes
app.get("/api/contacts", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

app.post("/api/contacts", async (req, res) => {
  const newContact = new Contact(req.body);
  await newContact.save();
  res.json(newContact);
});

// app.put("/api/contacts/:id", async (req, res) => {
//   const updated = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json(updated);
// });

app.put("/api/contacts/:id", async (req, res) => {
  try {
    const updated = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: 'after' }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/contacts/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});


if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/build")));
  app.get(/^\/.*$/, (req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/build", "index.html"));
});
}

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));