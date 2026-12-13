import fs from "fs";

process.umask(0o022);

const line =
  "★☆☆☆☆ Respawned and fell through the same trapdoor 23 times; he calls it 'learning the level.' I have learned it. I dream about it. The trapdoor and I are together now. He is the third wheel.";

if ([...line].length < 1 || [...line].length > 199) {
  throw new Error("entry line must be 1-199 characters, got " + [...line].length);
}

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(outDir + "/entry.txt", line + "\n", { mode: 0o644 });
