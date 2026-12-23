const express = require("express");
const path = require("path");
const fs = require("fs/promises");

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", async (req, res) => {
  try {
    const filePath = path.join(__dirname, "data.json");
    const data = await fs.readFile(filePath, "utf-8");
    const parsedData = JSON.parse(data);

    res.status(200).json(parsedData);
  } catch (error) {
    console.error("there was a problem", error);
  }
});

app.post("/", async (req, res) => {
  try {
    const filepath = path.join(__dirname, "data.json");
    const newNote = {
      id: Date.now(),
      ...req.body,
    };
    //default to an empty array if the fie doesn't exist
    let notes = [];
    try {
      const readData = await fs.readFile(filepath, "utf-8");
      notes = JSON.parse(readData);
    } catch (error) {
      if (error !== "ENOENT") throw Error;
    }

    notes.push(newNote);

    await fs.writeFile(filepath, JSON.stringify(notes, null, 2));

    res.status(201).json({
      note: newNote,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Could not create note",
    });
  }
});

app.patch("/:id", async (req, res) => {
  try {
    //get id from url
    const id = req.params.id;
    const numberId = Number.parseInt(id);

    const filePath = path.join(__dirname, "data.json");
    const readFile = await fs.readFile(filePath, "utf-8");

    //change id string to number
    if (numberId !== -1) {
      res.status(404).json({
        message: "id not mismatch",
      });
    }

    const newUpdates = req.body;
    const newUpdatedNote = readFile;
  } catch (error) {
    console.error(error);
  }
  
});

app.listen(port, () => {
  console.log(`your app is running on port, ${port}`);
});
