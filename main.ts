import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + inputName, "utf8");
const swapped = text.replace(/[A-Za-z]/g, (letter) => (letter < "a" ? letter.toLowerCase() : letter.toUpperCase()));
writeFileSync(outputDirectory + "/" + inputName.slice(0, -2) + "out", swapped);
