// Reuse a single bundle/browser to inspect a sequence without rebuilding for every still.
import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill} from '@remotion/renderer';
import {enableTailwind} from '@remotion/tailwind-v4';
import fs from 'node:fs';
import path from 'node:path';
const [id,dir,...frameArgs]=process.argv.slice(2);
if(!id||!dir||!frameArgs.length)throw Error('Usage: node tools/render-review.mjs Composition output-dir frame ...');
fs.mkdirSync(dir,{recursive:true});
const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts'),rspack:true,bundlerOverride:enableTailwind,symlinkPublicDir:true});
const browser=await openBrowser('chrome',{browserExecutable:process.env.REMOTION_CHROME||path.resolve('node_modules/.cache/cvk/chrome-headless-shell-linux64/chrome-headless-shell')});
try{
 const composition=await selectComposition({serveUrl,id,puppeteerInstance:browser});
 for(const arg of frameArgs){const frame=Number(arg);await renderStill({serveUrl,composition,puppeteerInstance:browser,frame,output:path.join(dir,`${frame}.jpg`),imageFormat:'jpeg',jpegQuality:85,scale:.4});console.log('frame',frame);}
}finally{await browser.close({silent:true});fs.rmSync(serveUrl,{recursive:true,force:true});}
