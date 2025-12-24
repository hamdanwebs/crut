const express = require("express");
const app = express();

app.use(express.json());

let items = []; // In-memory storage


app.post("/items", (req, res) => {
  const item = {
    id: Date.now(),
    name: req.body.name
  };
  items.push(item);
  res.json(item);
});



app.get("/items", (req, res) => {
  res.json(items);
});




app.put("/items/:id", (req, res) => {
  const item = items.find(i => i.id == req.params.id);
  if (!item) return res.status(404).send("Item not found");

  item.name = req.body.name;
  res.json(item);
});
  


app.delete("/items/:id", (req, res) => {
  items = items.filter(i => i.id != req.params.id);
  res.send("Item deleted");
});



app.listen(3000, () => {
  console.log("Server running on port 3000");
});


app.