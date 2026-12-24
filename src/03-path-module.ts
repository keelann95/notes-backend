import path = require("node:path");

const currentPath = process.cwd();
console.log(currentPath);

const userId = "42";
const originalName = "profile.photo.png";

const uploadFilePath = path.join(
  currentPath,
  "uploads",
  "users",
  userId,
  originalName,
);

console.log(uploadFilePath);

//returns final path 
const fileName = path.basename(uploadFilePath)
console.log(fileName);

//gets the extension
const fileExt = path.extname(uploadFilePath)
console.log(fileExt);
