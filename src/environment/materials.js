import * as THREE from 'three';

const path = new URL('../../public/assets/environment/', import.meta.url);

export function loadCityMaterials(renderer) {
  const loader = new THREE.TextureLoader();
  const pending = [];
  function load(name, color, repeat = true) {
    let resolve, reject;
    pending.push(new Promise((yes, no) => { resolve = yes; reject = no; }));
    const map = loader.load(new URL(name + '.webp', path).href, resolve, undefined, reject);
    if (color) map.colorSpace = THREE.SRGBColorSpace;
    if (repeat) {
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    }
    return map;
  }
  function surface(name, normal = 0) {
    const packed = load(name + '-arm', false);
    return {
      map: load(name + '-diff', true),
      aoMap: packed, aoMapIntensity: 0.55, roughnessMap: packed, roughness: 0.96,
      ...(normal && { normalMap: load(name + '-nor_gl', false), normalScale: new THREE.Vector2(normal, normal) }),
    };
  }

  const asphalt = surface('street', 0.42);
  const concrete = surface('walk', 0.24);
  const brick = surface('pavers', 0.52);
  const masonry = surface('wall', 0.58);
  const roof = surface('roof');
  const grass = load('grass-diff', true);
  const wood = load('wood-diff', true);
  const sky = load('daylight', true, false);
  sky.mapping = THREE.EquirectangularReflectionMapping;
  return { asphalt, concrete, brick, masonry, roof, grass, wood, sky, ready: Promise.all(pending) };
}

export function createPavementMaterial(surface, sidewalk = false) {
  const material = new THREE.MeshStandardMaterial({
    ...surface,
    color: sidewalk ? 0xc5c4bb : 0xc2c2bc,
    roughness: .98,
  });
  material.onBeforeCompile = shader => {
    const surfaceResponse = sidewalk ? `
      vec2 slab = vMapUv * vec2(1.0, 0.83);
      vec2 cell = floor(slab);
      vec2 seam = min(fract(slab), 1.0 - fract(slab));
      vec2 aa = max(fwidth(slab), vec2(0.002));
      vec2 joint = smoothstep(vec2(0.008), vec2(0.008) + aa, seam);
      float slabTone = fract(sin(dot(cell, vec2(13.9, 71.7))) * 143.76);
      diffuseColor.rgb *= (0.91 + slabTone * 0.14) * mix(0.71, 1.0, joint.x * joint.y);
    ` : `
      vec2 p = vMapUv * 0.34;
      float pavementTone = sin(p.x + sin(p.y * 1.1)) * sin(p.y * 1.43 - p.x * 0.61);
      diffuseColor.rgb *= 1.05 + pavementTone * 0.13;
    `;
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      ${surfaceResponse}
    `);
  };
  material.customProgramCacheKey = () => sidewalk ? 'concrete-joints' : 'asphalt-tone';
  return material;
}
