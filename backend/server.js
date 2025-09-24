const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;
const DB_FILE = "./db.json";

app.use(cors());
app.use(bodyParser.json());

const readDB = () => JSON.parse(fs.readFileSync(DB_FILE));
const writeDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

app.get("/users", (req, res) => {
  let { page = 1, limit = 10, search = "", sort = "id", order = "asc" } = req.query;
  page = parseInt(page);
  limit = parseInt(limit);

  let users = readDB().users;

  if (search) {
    users = users.filter(
      (u) =>
        u.firstName.toLowerCase().includes(search.toLowerCase()) ||
        u.lastName.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.department.toLowerCase().includes(search.toLowerCase())
    );
  }

  users.sort((a, b) => {
    if (a[sort] < b[sort]) return order === "asc" ? -1 : 1;
    if (a[sort] > b[sort]) return order === "asc" ? 1 : -1;
    return 0;
  });

  const start = (page - 1) * limit;
  const paginated = users.slice(start, start + limit);

  res.json({ total: users.length, page, limit, data: paginated });
});

app.post("/users", (req, res) => {
  const db = readDB();
  const newUser = {
    id: db.users.length ? db.users[db.users.length - 1].id + 1 : 1,
    ...req.body,
  };
  db.users.push(newUser);
  writeDB(db);
  res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  const db = readDB();
  const index = db.users.findIndex((u) => u.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "User not found" });

  db.users[index] = { ...db.users[index], ...req.body };
  writeDB(db);
  res.json(db.users[index]);
});

app.delete("/users/:id", (req, res) => {
  const db = readDB();
  const filtered = db.users.filter((u) => u.id != req.params.id);
  if (filtered.length === db.users.length) return res.status(404).json({ error: "User not found" });

  db.users = filtered;
  writeDB(db);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
