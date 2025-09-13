// src/tools/seed-example.js
import fs from "fs";
import path from "path";

const DATA_DIR = path.resolve("./data");
const safe = (s) => s.replace(/[^A-Za-z0-9._-]/g, "_");
const filePath = (ns, grp, item) =>
  path.join(DATA_DIR, safe(ns), safe(grp), `${safe(item)}.json`);

function seedItem(namespace, group, item, value) {
  const fp = filePath(namespace, group, item);
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, JSON.stringify(value, null, 2));
  console.log(`✅ Seeded ${namespace}/${group}/${item}`);
}

seedItem("d4-marketing", "zipData", "95035", {
  state: "Montana",
  county: "WHEATLAND",
  dma: 756,
  dma_name: "Billings",
  bc: "West",
  stateCode: "MT"
});

seedItem("d4-marketing", "zipData", "10001", {
  state: "New York",
  county: "New York",
  dma: 501,
  dma_name: "New York",
  bc: "East",
  stateCode: "NY"
});

console.log("🎉 Mock data seeded into ./data/");
