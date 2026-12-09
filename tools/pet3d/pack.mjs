import { NodeIO } from '@gltf-transform/core';
import { textureCompress, prune, dedup, weld, quantize } from '@gltf-transform/functions';
import sharp from 'sharp';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const [,, base, walk, run, out] = process.argv;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(base);
const root = doc.getRoot();
const byName = new Map(root.listNodes().map(n => [n.getName(), n]));
for (const [file, label] of [[walk, 'walk'], [run, 'run']]) {
  const src = await io.read(file);
  for (const a of src.getRoot().listAnimations()) {
    const na = doc.createAnimation(label);
    let miss = 0;
    for (const ch of a.listChannels()) {
      const tgt = byName.get(ch.getTargetNode().getName());
      if (!tgt) { miss++; continue; }
      const s = ch.getSampler();
      const inp = doc.createAccessor().setArray(s.getInput().getArray().slice()).setType('SCALAR');
      const outp = doc.createAccessor().setArray(s.getOutput().getArray().slice()).setType(s.getOutput().getType());
      const ns = doc.createAnimationSampler().setInput(inp).setOutput(outp).setInterpolation(s.getInterpolation());
      na.addSampler(ns).addChannel(doc.createAnimationChannel().setTargetNode(tgt).setTargetPath(ch.getTargetPath()).setSampler(ns));
    }
    console.log(label, 'channels', a.listChannels().length, 'missing', miss);
  }
}
const buf = root.listBuffers()[0];
root.listAccessors().forEach(a => a.setBuffer(buf));
root.listBuffers().slice(1).forEach(b => b.dispose());
for (const t of root.listTextures()) {
  const slots = doc.getGraph().listParentEdges(t).map(e => e.getName());
  t.setExtras({ slot: slots.join(',') });
}
await doc.transform(
  dedup(), prune(),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 85, slots: /baseColor/ }),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 90, slots: /normal/ }),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 85, slots: /metallicRoughness/ }),
  quantize({ quantizeWeight: 8 })
);
await io.write(out, doc);
