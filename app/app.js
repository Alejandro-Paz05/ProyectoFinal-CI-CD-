const { countWordsInFile } = require("./utils");
const fs = require("fs");

function main(filePath) {
  console.log(`Starting word count for ${filePath}`);

  if (!fs.existsSync(filePath)) {
    console.error(`Path does not exist: ${filePath}`);
    throw new Error(`FileNotFoundError: ${filePath}`);
  }

  const total = countWordsInFile(filePath);
  console.log(`Total words found: ${total}`);
  return total;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error("Usage: node app.js <file-path>");
    process.exit(1);
  }
  main(args[0]);
}

module.exports = { main };
