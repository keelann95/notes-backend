
const fs = require("fs/promises");
const Path = require("path");

const readFile = async () => {
  try {
    // 1. Create a safe file path
    const filePath = Path.join(__dirname, "data.json");

    // 2. Read the file
    const readData = await fs.readFile(filePath, "utf-8");

    // 3. Convert JSON into JavaScript data
    const items = JSON.parse(readData);

    // 4. Filter completed tasks
    const completedItems = items.filter(
      (item) => item.isCompleted
    );

    // 5. Transform their titles
    const formattedTitles = completedItems.map(
      (item) => item.title.toUpperCase()
    );

    // 6. Display results
    console.log("Processed Completed Titles:", formattedTitles);

  } catch (error) {
    console.error("Failed to process file:", error.message);
  }
};

readFile();
