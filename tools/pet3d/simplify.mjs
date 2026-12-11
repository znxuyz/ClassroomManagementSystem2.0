/* 面數太多的模型簡化成指定的三角面數:node simplify.mjs in.glb out.glb 15000 */
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, simplify, prune, dedup } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
const [,, src, out, target] = process.argv;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(src);
const p0 = doc.getRoot().listMeshes()[0].listPrimitives()[0];
const tris = p0.getIndices().getCount() / 3;
await MeshoptSimplifier.ready;
await doc.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: (+target) / tris, error: 0.01, lockBorder: false }), dedup(), prune());
const p = doc.getRoot().listMeshes()[0].listPrimitives()[0];
console.log('tris', tris, '→', p.getIndices().getCount() / 3, 'verts', p.getAttribute('POSITION').getCount());
await io.write(out, doc);
