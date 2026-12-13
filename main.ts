import fs from "fs";

process.umask(0o022);

const line = "★☆☆☆☆ Respawned and fell through the same trapdoor 23 times; he calls it 'learning the level.' I have learned it. I dream about it. The trapdoor and I are together now. He is the third wheel.";

const count = [...line].length;
if (count < 1 || count > 199) {
  throw new Error("entry line must be between 1 and 199 characters, got " + count);
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(outDir + "/entry.txt", line + "\n", { mode: 0o644 });
