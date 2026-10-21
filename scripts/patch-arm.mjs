import fs from 'node:fs';
import path from 'node:path';

// Define the arm track adjustments
// The goal is to scale down the robotic arm so the entire arm is visible on the landing page
// positioned alongside the giant "HIM ROBOTICS" text on the right side.

const filesToPatch = [
  path.resolve('vendor/_next/static/chunks/0ytv0luwctim3.js'),
  path.resolve('public/assets/static/chunks/0ytv0luwctim3.js'),
  path.resolve('.next/static/chunks/0ytv0luwctim3.js'),
];

// Target pattern in 0ytv0luwctim3.js:
// tracks:{"tablet+":{moveX:{start:...,zoom:{start:...}},mobile:{...}}

const newTabletTracks = 'moveX:{start:.12,startAt:0,middle:.08,middleAt:.5,end:0,endAt:1},moveY:{start:.06,startAt:0,middle:.01,middleAt:.5,end:.12,endAt:1},twist:{start:-1.51,startAt:0,middle:-.21,middleAt:.5,end:1.08,endAt:1},tip:{start:0,startAt:0,middle:0,middleAt:.5,end:.56,endAt:1},zoom:{start:.29,startAt:0,middle:.35,middleAt:.5,end:.45,endAt:1}';
const newMobileTracks = 'moveX:{start:0,startAt:0,middle:0,middleAt:.5,end:0,endAt:1},moveY:{start:0,startAt:0,middle:-.02,middleAt:.446,end:0,endAt:.946},twist:{start:-1.51,startAt:0,middle:-.01,middleAt:.5,end:.84,endAt:1},tip:{start:0,startAt:0,middle:0,middleAt:.5,end:-.01,endAt:1},zoom:{start:.30,startAt:0,middle:.35,middleAt:.5,end:.45,endAt:1}';

let patchedCount = 0;

for (const filePath of filesToPatch) {
  if (!fs.existsSync(filePath)) continue;
  let code = fs.readFileSync(filePath, 'utf8');

  const startIdx = code.indexOf('tracks:{');
  const endMarker = ',ease:6';
  const endIdx = code.indexOf(endMarker, startIdx);

  if (startIdx !== -1 && endIdx !== -1) {
    const replacement = `tracks:{"tablet+":{${newTabletTracks}},mobile:{${newMobileTracks}}}`;
    code = code.slice(0, startIdx) + replacement + code.slice(endIdx);
    fs.writeFileSync(filePath, code, 'utf8');
    console.log(`[patch-arm] Patched: ${filePath}`);
    patchedCount++;
  } else {
    console.warn(`[patch-arm] Pattern not found in: ${filePath}`);
  }
}

console.log(`[patch-arm] Successfully patched ${patchedCount} files.`);
