const fs = require("fs");
const path = require("path");
const { main } = require("../app/app");

describe("Word Count Tests", () => {
  let tmpFile;

  beforeEach(() => {
    tmpFile = path.join(__dirname, "temp-test.txt");
  });

  afterEach(() => {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  });

  test("should count words in a file", () => {
    fs.writeFileSync(tmpFile, "hello world this is a test");
    const result = main(tmpFile);
    expect(result).toBe(6);
  });

  test("should handle empty file", () => {
    fs.writeFileSync(tmpFile, "");
    const result = main(tmpFile);
    expect(result).toBe(0);
  });

  test("should throw error for non-existent file", () => {
    expect(() => main("/path/that/does/not/exist.txt")).toThrow();
  });
});
