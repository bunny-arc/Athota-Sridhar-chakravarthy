export interface SpherePoint3D {
  x: number;
  y: number;
  z: number;
}

export interface ProjectedTag {
  index: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

/**
 * Deterministically distributes N points evenly on a unit sphere using the Golden Angle Fibonacci lattice.
 */
export function generateFibonacciSpherePoints(count: number): SpherePoint3D[] {
  if (count <= 0) return [];
  if (count === 1) return [{ x: 0, y: 0, z: 1 }];

  const points: SpherePoint3D[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    points.push({ x, y, z });
  }

  return points;
}

/**
 * Rotates a 3D point around the X and Y axes (preserves Euclidean norm).
 */
export function rotatePoint3D(
  p: SpherePoint3D,
  angleX: number,
  angleY: number
): SpherePoint3D {
  const cosY = Math.cos(angleY);
  const sinY = Math.sin(angleY);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(angleX);
  const sinX = Math.sin(angleX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

/**
 * Projects a rotated unit-sphere point into 2D viewport coordinates with perspective scale & depth opacity.
 */
export function projectPoint3D(
  p: SpherePoint3D,
  index: number,
  radiusPx: number,
  cameraDistance = 3.2
): ProjectedTag {
  const depthFactor = cameraDistance / (cameraDistance - p.z);
  const x = p.x * radiusPx * depthFactor;
  const y = p.y * radiusPx * depthFactor;
  // Normalize z in [-1, 1] -> [0, 1]
  const depthNorm = (p.z + 1) * 0.5;
  const scale = Number((0.72 + depthNorm * 0.42).toFixed(3));
  const opacity = Number((0.36 + depthNorm * 0.64).toFixed(3));
  const zIndex = Math.round(depthNorm * 100);

  return { index, x, y, z: p.z, scale, opacity, zIndex };
}
