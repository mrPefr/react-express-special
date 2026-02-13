const esbuild = require("esbuild");

async function buildClient() {
  await esbuild.build({
    entryPoints: ["./client/client.js"], // your entry file
    bundle: true,                       // ← THIS is the magic
    outfile: "./client/app.js",         // output file
    loader: {
      ".js": "jsx",
    },
  });

  console.log("Client rebuilt");
}

module.exports = buildClient;
