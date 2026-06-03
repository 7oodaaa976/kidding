const express = require("express");
const app = express();

const port = process.env.PORT || 3000;

app.use(express.static("public"));

app.get("/api/messages", (req, res) => {
  res.json([
    "Initializing secure tunnel...",
    "Scanning device...",
    "Firewall bypass simulation...",
    "Access level: DEMO",
    "Uploading fake payload...",
    "System status: PRANK MODE 😆",
    "Relax... this is just a joke!"
  ]);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});