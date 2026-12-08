// One Packet, One Genius Upgrade — entry generator.
// Writes exactly ONE sentence (a single vivid, real-world upgrade) to
// /output/entry.txt. Node stdlib only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Whisk a spoonful of tahini into the steaming broth with a squeeze of lime until it turns silky, then crown the bowl with crackling toasted sesame seeds and torn mint.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
