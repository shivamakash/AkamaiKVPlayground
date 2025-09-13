import express from "express";
import fs from "fs";
import path from "path";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json({ limit: "2mb" })); // JSON values only
const PORT = process.env.PORT || 4000;
const DATA_DIR = path.resolve("./data"); // file-backed store

const safe = s => s.replace(/[^A-Za-z0-9._-]/g, "_");
const filePath = (ns, grp, item) => path.join(DATA_DIR, safe(ns), safe(grp), `${safe(item)}.json`);

app.get("/api/v1/namespaces/:ns/groups/:grp/items/:item", (req, res) => {
  const file = filePath(req.params.ns, req.params.grp, req.params.item);
  if (!fs.existsSync(file)) return res.status(404).send("Not Found");
  res.type("application/json").status(200).send(fs.readFileSync(file, "utf-8"));
});

app.put("/api/v1/namespaces/:ns/groups/:grp/items/:item", (req, res) => {
  const file = filePath(req.params.ns, req.params.grp, req.params.item);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(req.body ?? {}, null, 2));
  res.status(204).send(); // “no content” like EdgeKV PUTs
});

app.delete("/api/v1/namespaces/:ns/groups/:grp/items/:item", (req, res) => {
  const file = filePath(req.params.ns, req.params.grp, req.params.item);
  if (fs.existsSync(file)) fs.unlinkSync(file);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`📦 Mock EdgeKV running at http://localhost:${PORT}`);
  console.log(`📂 Data dir: ${DATA_DIR}`);
});
