const { readFile, writeFile } = require("node:fs/promises");
const path = require("path");
const { mkdir } = require("node:fs/promises");

const dbDir = path.join(__dirname, "..", "db");

const getDBFile = (resourceName) => {
  return path.join(dbDir, `${resourceName}.json`);
};

const saveDB = async (resourceName, data) => {
  await mkdir(dbDir, { recursive: true });
  await writeFile(
    getDBFile(resourceName),
    JSON.stringify(data, null, 2),
    "utf-8"
  );
};

const loadDB = async (resourceName) => {
  try {
    const result = await readFile(getDBFile(resourceName), "utf-8");
    return JSON.parse(result);
  } catch (error) {
    if (error.code === "ENOENT") {
      await saveDB(resourceName, []);
    }
    return [];
  }
};

module.exports = { loadDB, saveDB };
