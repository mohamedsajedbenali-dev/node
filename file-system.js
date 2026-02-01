//task3
const fs = require("fs");

// Create a file
fs.writeFileSync("welcome.txt", "Hello Node");

// Read the file
fs.readFile("welcome.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});