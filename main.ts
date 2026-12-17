import fs from 'node:fs';

// The umbrella speaks for itself: why it vanished in the rain.
const entry =
  'Every storm you opened me like a parachute in a knife fight, so yes, I now live anonymously in a café stand and flinch whenever it drizzles.\n';

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', entry);
console.log('Wrote /output/entry.txt:', entry.trim().length, 'characters');
