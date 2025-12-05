const fs = require("fs");

function countWordsInFile(filePath) {
  const text = fs.readFileSync(filePath, "utf-8");
  const words = text.trim().split(/\s+/);
  return words.filter((word) => word.length > 0).length;
}

module.exports = { countWordsInFile };
