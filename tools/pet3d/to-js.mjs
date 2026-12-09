/* 把整理好的 GLB 包成 assets/pets3d/<key>.js(base64)。
   用法:node to-js.mjs bear-guardian.glb bear-guardian */
import { readFileSync, writeFileSync } from 'node:fs';
const [,, glb, key] = process.argv;
const b64 = readFileSync(glb).toString('base64');
writeFileSync(new URL(`../../assets/pets3d/${key}.js`, import.meta.url),
  `/* ${key} 的 3D 模型(Meshy 綁骨架,含 walk / run 兩段動作)。\n` +
  `   GLB 用 base64 包在 js 裡:file:// 開的時候 fetch 會被擋。重做方法:tools/pet3d/README.md */\n` +
  `(window.PET_MODEL_DATA = window.PET_MODEL_DATA || {})['${key}'] =\n  '${b64}';\n`);
console.log(`assets/pets3d/${key}.js`, Math.round(b64.length / 1024), 'KB');
