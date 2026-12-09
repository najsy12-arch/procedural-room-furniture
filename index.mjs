import { CylinderGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

function group(...children) {
  const result = new Group();
  result.add(...children.flat());
  return result;
}

function at(geometry, material, x, y, z) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function box(w, h, d, round, material, x = 0, bottom = 0, z = 0) {
  return at(new RoundedBoxGeometry(w, h, d, 3, round), material, x, bottom + h / 2, z);
}

function cylinder(top, base, h, material, x = 0, bottom = 0, z = 0, sides = 32) {
  return at(new CylinderGeometry(top, base, h, sides), material, x, bottom + h / 2, z);
}

function legs(w, d, h, material, r, inset) {
  return [-1, 1].flatMap((sx) => [-1, 1].map((sz) =>
    cylinder(r, r * .8, h, material, sx * (w / 2 - inset), 0, sz * (d / 2 - inset), 12)));
}

function materials(overrides) {
  return {
    fabric: overrides.fabric ?? new MeshStandardMaterial({ color: 0x63776d, roughness: .93 }),
    wood: overrides.wood ?? new MeshStandardMaterial({ color: 0x9a7753, roughness: .72 }),
    accent: overrides.accent ?? new MeshStandardMaterial({ color: 0xbd855c, roughness: .9 }),
  };
}

/**
 * Procedural props only. Units are meters; the origin is at floor level;
 * seating faces local +Z. Each call creates independent groups and geometry.
 */
export function createFurnitureBuilders(overrides = {}) {
  const { fabric, wood, accent } = materials(overrides);
  return {
    sofa() {
      const frame = group(
        box(2.1, .3, .92, .07, fabric, 0, .1),
        box(2.1, .5, .22, .09, fabric, 0, .3, -.35),
        [-.95, .95].map(x => box(.2, .36, .9, .08, fabric, x, .26)),
        legs(2, .8, .1, wood, .018, .06),
      );
      for (const x of [-.57, 0, .57]) {
        const back = box(.54, .36, .17, .075, fabric, x, .52, -.2);
        back.rotation.x = -.14;
        frame.add(box(.555, .15, .66, .065, fabric, x, .4, .1), back);
      }
      return frame;
    },
    armchair() {
      const back = box(.66, .5, .13, .06, accent, 0, .4, -.3);
      back.rotation.x = -.22;
      return group(
        box(.66, .14, .64, .06, accent, 0, .3, .02), back,
        legs(.72, .7, .3, wood, .02, .03),
        [-.36, .36].flatMap(x => [
          box(.05, .035, .72, .015, wood, x, .52),
          ...[-.3, .3].map(z => cylinder(.016, .016, .24, wood, x, .29, z, 12)),
        ]),
      );
    },
    coffeeTable() {
      return group(
        cylinder(.45, .45, .035, wood, 0, .345, 0, 56),
        cylinder(.42, .42, .02, wood, 0, .325, 0, 56),
        cylinder(.1, .16, .325, wood),
        cylinder(.25, .25, .015, wood, 0, 0, 0, 40),
      );
    },
    pouf() {
      const mesh = at(new SphereGeometry(.27, 32, 20), accent, 0, .27 * .68, 0);
      mesh.scale.y = .68;
      return group(mesh);
    },
  };
}
