const fs = require("fs");
const babel = require("@babel/core");

function buildClient() {
  const inputFile = "./client/client.js";
  const outputFile = "./client/app.js";

  const code = fs.readFileSync(inputFile, "utf8");

const result = babel.transformSync(code, {
  presets: [
    ["@babel/preset-env", { modules: false }],
    "@babel/preset-react",
  ],
});


  fs.writeFileSync(outputFile, result.code);
  console.log("Client rebuilt at", new Date().toLocaleTimeString());
}

module.exports = buildClient;
