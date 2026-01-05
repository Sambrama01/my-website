const express = require("express");
const path = require("path");
const app = express();
const port = 5000;

// Serve static frontend files
app.use(express.static(path.join(__dirname, "frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "test.html")); 
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
