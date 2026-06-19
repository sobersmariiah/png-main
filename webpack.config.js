const path = require("path");

module.exports = {
  mode: "development",
  entry: "./src/input.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "output.js",
  },
  watch: true,
};
