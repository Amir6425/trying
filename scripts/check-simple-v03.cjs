const ts = require('typescript');
const fs = require('fs');
const vm = require('vm');
const assert = require('node:assert/strict');
function load(file) {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: {module: ts.ModuleKind.CommonJS},
  }).outputText, {exports});
  return exports;
}
const motion = load('src/v03/motion.ts');
const {scenes} = load('src/v03/scenes.ts');
assert.equal(scenes[0].start, 0);
assert.equal(scenes.at(-1).end, 70);
for (let i = 1; i < scenes.length; i++) {
  assert.equal(Math.round(scenes[i-1].end*30), Math.round(scenes[i].start*30));
}
const cues = JSON.parse(fs.readFileSync('src/v03/karaoke.json'));
const seen = new Set();
let maxLengthError = 0;
for (let f = 0; f < 2100; f++) {
  const arm = motion.arm(f);
  assert.deepEqual(arm.hand, motion.ring(f));
  for (const [a,b] of [[arm.shoulder,arm.elbow],[arm.elbow,arm.hand]]) {
    maxLengthError = Math.max(maxLengthError, Math.abs(Math.hypot(a.x-b.x,a.y-b.y)-82));
  }
  for (const side of [-1,1]) {
    const a=motion.foot(f,side,1.25), b=motion.foot(f+.01,side,1.25);
    if(a.stance && b.stance) assert.ok(Math.abs((a.x+f*1.25)-(b.x+(f+.01)*1.25))<1e-8);
  }
  let active=0;
  cues.forEach((cue,i)=>cue.words.forEach((word,j)=>{
    if(f>=word.startFrame && f<word.endFrame) {active++;seen.add(`${i}:${j}`);}
  }));
  assert.ok(active<=1, `Overlapping yellow words at frame ${f}`);
}
assert.ok(maxLengthError<1e-8);
assert.equal(seen.size,cues.reduce((n,c)=>n+c.words.length,0));
console.log(`${scenes.length} contiguous scenes; ${seen.size} highlighted words; fixed stance; arm error ${maxLengthError}`);
