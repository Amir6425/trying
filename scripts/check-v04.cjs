const fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript'),assert=require('node:assert/strict');
function load(path){const exports={};vm.runInNewContext(ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.React}}).outputText,{exports,require:()=>({})});return exports;}
const {shots,RELATIVES}=load('src/v04/Film.tsx'),{elbow}=load('src/v04/Actor.tsx'),{hatchRing}=load('src/v04/Discovery.tsx');
assert.equal(RELATIVES,40);assert.equal(shots[0].a,0);assert.equal(shots.at(-1).b,70);
for(let i=1;i<shots.length;i++)assert.equal(Math.round(shots[i-1].b*30),Math.round(shots[i].a*30));
let error=0;
for(let f=0;f<=120;f++){
 const a=f/120*82*Math.PI/180,hand=hatchRing(a),shoulder={x:388,y:728},e=elbow(shoulder,hand,-1,90);
 assert.ok(Math.hypot(hand.x-shoulder.x,hand.y-shoulder.y)<180);
 assert.ok(Math.abs(Math.hypot(hand.x-550,hand.y-850)-Math.hypot(160,10))<1e-8);
 for(const [p,q]of[[shoulder,e],[e,hand]])error=Math.max(error,Math.abs(Math.hypot(p.x-q.x,p.y-q.y)-90));
}
assert.ok(error<1e-8);
for(let f=0;f<2100;f++)assert.equal(shots.filter(s=>f>=Math.round(s.a*30)&&f<Math.round(s.b*30)).length,1);
console.log(`${shots.length} contiguous shots, 2100 frames, ${RELATIVES} relatives; lid arm max error ${error}`);
