# Procedural Room Furniture

Four simple reusable Three.js props: a sofa, armchair, round coffee table and pouf. Each mesh is built from primitives; no model assets, textures, room plans, environment configuration or network requests are needed.

```js
import { createFurnitureBuilders } from "./index.mjs";

const props = createFurnitureBuilders();
const sofa = props.sofa();
sofa.position.set(0, 0, -1);
scene.add(sofa);
```

Each factory returns an independent Three.js group with meter-scale geometry. Its origin is at the floor center and seating faces local +Z. Pass `{ fabric, wood, accent }` with your own Three.js materials to customize the colors. Groups from the same builder share materials, so dispose of those materials only after you are done with all groups that use them.

Run `npm ci` and `npm test` (Node 20+). Use a bundler or an import map to load the dependency in a browser.

## 한국어

소파, 암체어, 원형 테이블, 푸프를 Three.js 기본 도형으로 만드는 예제입니다. 실제 집의 구조·가구 배치나 이미지 파일을 포함하지 않습니다.

Source preview. No redistribution license has been selected for this code. Three.js is an external dependency, not bundled here.
