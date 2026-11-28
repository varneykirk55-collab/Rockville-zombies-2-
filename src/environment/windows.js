import * as THREE from 'three';

const TILE = 128;
const STYLES = [
  { frame: '#918574', sill: '#a69a88', pane: '#829bac', layout: 'sash' },
  { frame: '#5e6461', sill: '#848881', pane: '#93abb9', layout: 'pair' },
  { frame: '#595a53', sill: '#7d7b70', pane: '#a0afae', layout: 'single' },
  { frame: '#85796c', sill: '#aaa395', pane: '#899fae', layout: 'sash' },
];

export function createWindowMaterial() {
  const atlas = document.createElement('canvas');
  atlas.width = TILE * STYLES.length;
  atlas.height = TILE;
  const ctx = atlas.getContext('2d');
  function rect(color, x, y, width, height) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }
  for (const [index, style] of STYLES.entries()) {
    ctx.save();
    ctx.translate(index * TILE, 0);
    rect(style.frame, 0, 0, TILE, TILE);
    rect('#242c30', 6, 8, 116, 108);
    const glass = ctx.createLinearGradient(0, 9, 4, 115);
    glass.addColorStop(0, style.pane);
    glass.addColorStop(.49, '#778d97');
    glass.addColorStop(.53, '#5d6b71');
    glass.addColorStop(1, '#484d4e');
    rect(glass, 13, 14, 102, 97);
    rect('#545c5b', 13, 14, 102, 4);
    rect('#b6beb3', 13, 109, 102, 2);
    if (style.layout === 'sash') {
      rect(style.frame, 12, 55, 104, 6);
      rect(style.frame, 61, 14, 5, 97);
      for (const y of [34, 81]) rect(style.frame, 12, y, 104, 2);
    } else if (style.layout === 'pair') {
      rect(style.frame, 60, 14, 7, 97);
      rect(style.frame, 12, 39, 104, 3);
    }
    rect(style.sill, 0, 117, 128, 7);
    rect('#4e4941', 0, 124, 128, 4);
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(atlas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  const material = new THREE.MeshStandardMaterial({ map: texture, roughness: .68, metalness: .04 });
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'attribute float windowStyle;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>
      vMapUv.x = (windowStyle + mix(0.0234375, 0.9765625, vMapUv.x)) / 4.0;
    `);
  };
  material.customProgramCacheKey = () => 'window-atlas';
  return material;
}

export function addWindowBatch(group, windows, material) {
  if (!windows.length) return;
  const geometry = new THREE.PlaneGeometry(1, 1);
  const styles = new Float32Array(windows.length);
  const panes = new THREE.InstancedMesh(geometry, material, windows.length);
  panes.name = 'Framed glazing';
  const transform = new THREE.Object3D();
  const tint = new THREE.Color();
  windows.forEach((item, index) => {
    styles[index] = item.style;
    transform.position.set(item.x, item.y, item.z);
    transform.rotation.y = item.angle;
    transform.scale.set(item.width + .10, item.height + .10, 1);
    transform.updateMatrix();
    panes.setMatrixAt(index, transform.matrix);
    panes.setColorAt(index, tint.setHex(item.color));
  });
  geometry.setAttribute('windowStyle', new THREE.InstancedBufferAttribute(styles, 1));
  panes.receiveShadow = true;
  panes.computeBoundingSphere();
  const { center, radius } = panes.boundingSphere;
  const lod = new THREE.LOD();
  lod.name = 'Window visibility';
  lod.position.copy(center);
  panes.position.copy(center).negate();
  lod.addLevel(panes, 0);
  lod.addLevel(new THREE.Group(), 190 + radius, .08);
  group.add(lod);
}
