// Keep backend defaults identical to the frontend's typed, source-backed content.
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '..');
let base = fs.readFileSync(path.join(root, 'frontend/src/data/content.js'),'utf8').replace(/export const /g,'const ');
let page = fs.readFileSync(path.join(root, 'frontend/src/data/pageDefaults.js'),'utf8').replace(/^import .*;\r?\n/gm,'').split('export function mergePage')[0].replace('export const DEFAULT_PAGE','const DEFAULT_PAGE').replace('export function streamlinePage', 'function streamlinePage');
const publishedPage = JSON.parse(fs.readFileSync(path.join(root, 'frontend/src/data/publishedPage.json'), 'utf8'));
const data = vm.runInNewContext(`${base}\n${page}\nJSON.stringify(DEFAULT_PAGE,null,2);`, { publishedPage });
fs.writeFileSync(path.join(root, 'backend/page_defaults.json'),data);
console.log('Synchronized page defaults.');
