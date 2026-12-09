import test from "node:test";
import assert from "node:assert/strict";
import { Box3, Group, MeshStandardMaterial } from "three";
import { createFurnitureBuilders } from "../index.mjs";

test("each prop has finite geometry with its floor at local y=0", () => {
  const builders = createFurnitureBuilders();
  assert.deepEqual(Object.keys(builders), ["sofa", "armchair", "coffeeTable", "pouf"]);
  for (const [name, build] of Object.entries(builders)) {
    const prop = build();
    assert.ok(prop instanceof Group, name);
    const bounds = new Box3().setFromObject(prop, true);
    assert.ok(Math.abs(bounds.min.y) < 1e-6, name);
    for (const axis of ["x", "y", "z"]) {
      assert.ok(Number.isFinite(bounds.max[axis]) && bounds.max[axis] > bounds.min[axis], name);
    }
  }
});

test("calls do not share mesh geometry or transforms", () => {
  const { sofa } = createFurnitureBuilders();
  const a = sofa();
  const b = sofa();
  assert.notEqual(a.children[0].geometry, b.children[0].geometry);
  a.position.x = 12;
  assert.equal(b.position.x, 0);
});

test("material overrides are accepted without being mutated", () => {
  const fabric = new MeshStandardMaterial({ color: 0x112233 });
  const sofa = createFurnitureBuilders({ fabric }).sofa();
  assert.strictEqual(sofa.children[0].material, fabric);
  assert.equal(fabric.color.getHex(), 0x112233);
});
