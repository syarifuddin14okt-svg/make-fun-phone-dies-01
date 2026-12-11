// Phone Dies at 1%: One-Line Joke Contest — original entry.
//
// Draft 1: "At 1%, I don't text goodbye — I negotiate with my charger
// like it's a hostage negotiator on lunch."
// Critique: the hostage image is busy and a little mean; "negotiate
// with my charger" is the generic version of this joke, and the punch
// lands on the negotiator's lunch rather than on the dying phone.
// Revision 1: drop the charger negotiation for the deathbed whisper
// everyone has actually done — "At 1% I whispered 'stay with me,' and
// my phone used its final strength to show me a low battery warning."
// Critique: warmer and lived-in, but a low-battery warning at 1% is
// exactly what the reader expects, so the turn has no surprise.
// Revision 2: keep the whisper, but let the phone waste its
// last strength on the one popup that always arrives too late — the
// offer to turn Battery Saver on, asked at the moment it can no
// longer save anything. "spent" sharpens "used", and ending on "on"
// leaves the unanswered question hanging as the screen goes dark.
// Critique: clear, but the popup wording is flat reportage; the
// comedy is in its terrible timing, so name that timing outright.
// Revision 3: the phone politely asks if NOW is a good time for
// Battery Saver — bureaucratic calm at the exact worst moment.
// Critique: the timing gag lands, but at 126 characters the tail
// drags — "my phone" repeats the subject, "spent its last strength
// asking" is wordy, and splitting "turn ... on" buries the punch
// noun before a weak final particle.
// Revision 4 (final): "it used its dying breath to ask" mirrors the
// opening whisper (both are last, quiet utterances), cuts fifteen
// characters, and ends squarely on "Battery Saver" itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 1% I whispered 'stay with me,' and it used its dying breath to ask if now was a good time for Battery Saver.";

const count = [...LINE].length;
if (count < 1 || count > 140 || LINE.trim() === "") {
  throw new Error(`entry must be 1-140 non-blank characters, got ${count}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${count}-character line to ${join(outDir, "entry.txt")}`);
