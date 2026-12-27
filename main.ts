import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDirectory)[0];
const data = readFileSync(inputDirectory + "/" + inputName);

for (let index = 0; index < data.length; index++) {
  const byte = data[index];
  if (byte >= 65 && byte <= 90) {
    data[index] = byte + 32;
  } else if (byte >= 97 && byte <= 122) {
    data[index] = byte - 32;
  }
}

writeFileSync(outputDirectory + "/" + inputName.slice(0, -2) + "out", data);
