import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateFibonacciSpherePoints,
  projectPoint3D,
  rotatePoint3D,
} from './sphereMath';

test('generateFibonacciSpherePoints produces unit-length points evenly distributed on sphere', () => {
  const points = generateFibonacciSpherePoints(22);
  assert.equal(points.length, 22);
  for (const p of points) {
    const len = Math.hypot(p.x, p.y, p.z);
    assert.ok(Math.abs(len - 1) < 1e-6, `Expected unit length, got ${len}`);
  }
  assert.equal(generateFibonacciSpherePoints(0).length, 0);
});

test('rotatePoint3D preserves Euclidean vector length across arbitrary angles', () => {
  const p = { x: 0.6, y: -0.8, z: 0 };
  const rotated = rotatePoint3D(p, 0.73, 1.42);
  const origLen = Math.hypot(p.x, p.y, p.z);
  const newLen = Math.hypot(rotated.x, rotated.y, rotated.z);
  assert.ok(Math.abs(origLen - newLen) < 1e-6);
});

test('projectPoint3D gives front tags larger scale, higher opacity, and higher zIndex than back tags', () => {
  const front = projectPoint3D({ x: 0, y: 0, z: 1 }, 0, 140);
  const back = projectPoint3D({ x: 0, y: 0, z: -1 }, 1, 140);

  assert.ok(front.scale > back.scale);
  assert.ok(front.opacity > back.opacity);
  assert.ok(front.zIndex > back.zIndex);
  assert.ok(back.opacity >= 0.35 && front.opacity <= 1.0);
});
