import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputName = readdirSync("/input")[0];
const data = readFileSync("/input/" + inputName);

for (let index = 0; index < data.length; index++) {
  const byte = data[index];
  if (byte >= 65 && byte <= 90) {
    data[index] = byte + 32;
  } else if (byte >= 97 && byte <= 122) {
    data[index] = byte - 32;
  }
}

writeFileSync("/output/" + inputName.slice(0, -2) + "out", data);
