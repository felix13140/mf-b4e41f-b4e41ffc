const fs = require("fs");
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inputDir)[0];
const id = name.slice(0, -3);
const text = fs.readFileSync(inputDir + "/" + name, "utf8");
const lines = text.endsWith("\n") ? text.slice(0, -1).split("\n") : (text.length ? text.split("\n") : []);
function balanced(line) {
  const stack = [];
  const close = { ")": "(", "]": "[", "}": "{" };
  for (const ch of line) {
    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
    else if (Object.prototype.hasOwnProperty.call(close, ch)) {
      if (stack.pop() !== close[ch]) return false;
    }
  }
  return stack.length === 0;
}
const out = lines.map((line) => (balanced(line) ? "true" : "false")).join("\n");
fs.writeFileSync(outputDir + "/" + id + ".out", (lines.length ? out + "\n" : ""));
