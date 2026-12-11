/* 自己綁骨架的共用部分(rig-bird.mjs、rig-quad.mjs 用)。

   rig(src, out, bones, weigh)
     bones:[[名字, 爸爸的名字或 null, [x, y, z]], ...](模型座標,骨頭都不轉)
     weigh(x, y, z) → { 骨頭名字: 權重, ... }(會自動取前 4 大、加總變 1)

   權重用位置分區 + 平滑過渡算(sm),不是自動蒙皮;分區的邊界寫在 rigs/<key>.json。 */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';

export const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const mir = p => [-p[0], p[1], p[2]];

export async function rig(src, out, bones, weigh) {
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
  const doc = await io.read(src);
  const root = doc.getRoot();
  const scene = root.listScenes()[0];
  const meshNodes = root.listNodes().filter(n => n.getMesh());
  if (meshNodes.length !== 1) throw new Error('只處理一個網格的模型,這個有 ' + meshNodes.length + ' 個');
  const meshNode = meshNodes[0];
  const m = meshNode.getMatrix();
  if (m.some((v, i) => Math.abs(v - (i % 5 === 0 ? 1 : 0)) > 1e-6)) throw new Error('網格節點有位移或旋轉,先處理掉再綁');

  const node = {}, world = {};
  const armature = doc.createNode('Armature');
  scene.addChild(armature);
  for (const [name, parent, pos] of bones) {
    const n = doc.createNode(name);
    const pw = parent ? world[parent] : [0, 0, 0];
    n.setTranslation([pos[0] - pw[0], pos[1] - pw[1], pos[2] - pw[2]]);
    (parent ? node[parent] : armature).addChild(n);
    node[name] = n; world[name] = pos;
  }
  const J = Object.fromEntries(bones.map((b, i) => [b[0], i]));
  const ibm = new Float32Array(bones.length * 16);
  bones.forEach((b, i) => {
    const p = world[b[0]];
    ibm.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -p[0], -p[1], -p[2], 1], i * 16);
  });
  const skin = doc.createSkin('Skin')
    .setSkeleton(node[bones[0][0]])
    .setInverseBindMatrices(doc.createAccessor().setType('MAT4').setArray(ibm));
  bones.forEach(b => skin.addJoint(node[b[0]]));
  meshNode.setSkin(skin);

  for (const p of meshNode.getMesh().listPrimitives()) {
    const pos = p.getAttribute('POSITION'), n = pos.getCount(), v = [0, 0, 0];
    const jo = new Uint8Array(n * 4), we = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      pos.getElement(i, v);
      const w = weigh(v[0], v[1], v[2]);
      const top = Object.entries(w).filter(e => e[1] > 1e-4).sort((a, b) => b[1] - a[1]).slice(0, 4);
      const sum = top.reduce((a, b) => a + b[1], 0) || 1;
      top.forEach(([k, a], s) => {
        if (!(k in J)) throw new Error('沒有這根骨頭:' + k);
        jo[i * 4 + s] = J[k]; we[i * 4 + s] = a / sum;
      });
    }
    p.setAttribute('JOINTS_0', doc.createAccessor().setType('VEC4').setArray(jo));
    p.setAttribute('WEIGHTS_0', doc.createAccessor().setType('VEC4').setArray(we));
  }
  const buf = root.listBuffers()[0];
  root.listAccessors().forEach(a => a.setBuffer(buf));
  await io.write(out, doc);
  console.log('骨架做好了:', bones.length, '根骨頭 →', out);
}
