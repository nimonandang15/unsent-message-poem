import * as fs from "node:fs";

// A poem for the last message you never sent.
// The message itself opens the poem — "Dad, the tomatoes came up
// this year." — typed at 2 a.m. to a number that stopped answering
// in March, then deleted word by word, like pulling the plants up
// by the roots. It lives in drafts now: a seed packet never
// planted. Some nights the writer opens it just to hear "Good.
// Save me some," and the kitchen smells of rain again. The turn
// is the last stanza: the words are not kept because he might
// still read them — the phone says Not Delivered — but because
// some words are not for sending. They are for keeping the garden
// watered after the gardener is gone. Concrete anchors throughout
// (2 a.m., March, seed packet, kitchen rain, "Not Delivered")
// carry the feeling instead of explaining it.
const text = `Dad, the tomatoes came up this year.
I typed it at 2 a.m., thumb over Send,
to a number that stopped answering in March.
The screen went dark. I deleted it, word by word,
like pulling the plants up by the roots.

It lives in my drafts now, one line long,
a seed packet I never got to plant.
Some nights I open it just to hear you say,
“Good. Save me some,” and the kitchen
smells of rain again.

My phone still says Not Delivered.
But I keep the message, unmailed, unspoken —
not because you might still read it,
but because some words are not for sending.
They are for keeping the garden watered
after the gardener is gone.`;

// Gate: UTF-8 text of 1 to 1000 characters, not only whitespace,
// no trailing newline. The poem is well inside the gate.
if (text.length < 1 || text.length > 1000) {
  throw new Error(`Expected 1-1000 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");

// Verify the written file, not just the string: the poem must be
// exactly the 624-character text above, so a stray edit or an
// encoding slip fails loudly instead of shipping a different poem.
const written = fs.readFileSync("/output/entry.txt", "utf8");
if (written !== text || [...written].length !== 624) {
  throw new Error("entry.txt does not hold the exact 624-character poem");
}
