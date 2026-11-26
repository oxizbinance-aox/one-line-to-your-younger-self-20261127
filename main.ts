// One Line to Your Younger Self
// A single line of advice, spoken to the kid I used to be.
// It prints exactly one line, every time, nothing else.

const LINE =
  "Don't buy the rare cards with lunch money, kid — hunger collects too.";

// A one-liner only works if it stays one line: short enough to
// remember, long enough to land. Guard the shape before printing.
if (LINE.length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-empty line");
}

// The line was written to 69 characters on purpose — one breath,
// no room for a lecture. If an edit ever stretches it, fail loudly
// instead of silently shipping a paragraph.
const EXPECTED_LENGTH = 69;
if (LINE.length !== EXPECTED_LENGTH) {
  throw new Error(`line must be ${EXPECTED_LENGTH} characters, got ${LINE.length}`);
}

// Why this line: the kid traded his lunch money for rare cards,
// thinking the cards were the collection. The twist is that hunger
// was collecting too — every skipped meal kept score. The em dash
// is the pause where the kid realises it.

console.log(LINE);
