// 5:00 A.M. The alarm clock has been preparing for this all night,
// and it would like a little credit for the performance.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

async function sendWakeUpText(): Promise<void> {
  const greeting = "Good morning.";
  const confession =
    "I stayed awake all night rehearsing this exact moment, so please pretend my performance worked.";
  const text = [greeting, confession].join(" ");

  const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  await mkdir(destination, { recursive: true });
  await writeFile(path.join(destination, "entry.txt"), text, "utf8");
}

await sendWakeUpText();
