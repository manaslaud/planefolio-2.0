const THREE = require("three");
const CURVE_DISTANCE = 250;
const pts = [
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(0, 0, -CURVE_DISTANCE),
  new THREE.Vector3(100, 0, -2 * CURVE_DISTANCE),
  new THREE.Vector3(-100, 0, -3 * CURVE_DISTANCE),
  new THREE.Vector3(100, 0, -4 * CURVE_DISTANCE),
  new THREE.Vector3(0, 0, -5 * CURVE_DISTANCE),
  new THREE.Vector3(0, 0, -6 * CURVE_DISTANCE),
  new THREE.Vector3(0, 0, -7 * CURVE_DISTANCE),
  new THREE.Vector3(0, 0, -8 * CURVE_DISTANCE),
  new THREE.Vector3(0, 0, -9 * CURVE_DISTANCE),
];
const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
curve.arcLengthDivisions = 2000;
curve.getLengths(2000);
const curveLength = curve.getLength();

const OPEN_AIR_FRICTION = 3;
const AIRPLANE_MAX_SPEED = 180;
const AIRPLANE_MAX_YAW_RATE = 0.9;
const CURVE_LOOKAHEAD_DISTANCE = 200;
const CURVATURE_SAMPLES = 5;

const _tangentA = new THREE.Vector3();
const _tangentB = new THREE.Vector3();

function upcomingCurvature(curve, curveLength, u, direction) {
  const lookahead = CURVE_LOOKAHEAD_DISTANCE / curveLength;
  const origin = THREE.MathUtils.clamp(u, 0, 1);
  let peak = 0;
  let prevU = origin;
  curve.getTangentAt(prevU, _tangentA);
  if (_tangentA.lengthSq() < 1e-8) return 0;

  for (let i = 1; i <= CURVATURE_SAMPLES; i++) {
    const nextU = THREE.MathUtils.clamp(
      origin + direction * lookahead * (i / CURVATURE_SAMPLES),
      0,
      1
    );
    const arc = Math.abs(nextU - prevU) * curveLength;
    if (arc < 1e-3) break;

    curve.getTangentAt(nextU, _tangentB);
    if (_tangentB.lengthSq() < 1e-8) break;

    const dTheta = Math.acos(
      THREE.MathUtils.clamp(_tangentA.dot(_tangentB), -1, 1)
    );
    if (Number.isFinite(dTheta)) {
      peak = Math.max(peak, dTheta / arc);
    }
    _tangentA.copy(_tangentB);
    prevU = nextU;
  }

  return peak;
}

// Simulate: user instantly scrolls to offset=1 at t=0 and holds it there.
// How long (and how much "scroll distance" in pages) until lastScroll reaches
// the point where end-trigger fires (z < lastPointZ+100)?
function simulate(scrollOffsetFinal, friction) {
  let lastScroll = 0;
  let flightSpeed = 0;
  const dt = 1 / 60;
  let t = 0;
  const maxT = 120; // seconds cap
  const last = pts[pts.length - 1];
  const endZ = last.z + 100;
  while (t < maxT) {
    const scrollOffset = scrollOffsetFinal;
    const offsetError = scrollOffset - lastScroll;
    const direction = Math.sign(offsetError);
    const frictionScale = friction / OPEN_AIR_FRICTION;
    const proportionalSpeed = Math.abs(offsetError) * friction * curveLength;
    let targetSpeed =
      direction *
      Math.min(proportionalSpeed, AIRPLANE_MAX_SPEED * frictionScale);

    if (direction !== 0) {
      const curvature = upcomingCurvature(
        curve,
        curveLength,
        lastScroll,
        direction
      );
      if (curvature > 1e-4) {
        const yawLimited = AIRPLANE_MAX_YAW_RATE / curvature;
        targetSpeed = direction * Math.min(Math.abs(targetSpeed), yawLimited);
      }
    }

    const braking = Math.abs(targetSpeed) < Math.abs(flightSpeed);
    const response = braking ? 4 : 10;
    flightSpeed += (targetSpeed - flightSpeed) * (1 - Math.exp(-response * dt));

    let stepWorld = flightSpeed * dt;
    const remainingWorld = offsetError * curveLength;
    if (Math.abs(stepWorld) > Math.abs(remainingWorld)) {
      stepWorld = remainingWorld;
      flightSpeed = 0;
    }

    lastScroll = THREE.MathUtils.clamp(
      lastScroll + stepWorld / curveLength,
      0,
      1
    );
    t += dt;

    const curPoint = curve.getPointAt(lastScroll);
    if (curPoint.z < endZ) {
      return { t, lastScroll, triggeredEnd: true };
    }
    if (lastScroll >= 1 - 1e-6 && Math.abs(flightSpeed) < 1e-3) {
      return { t, lastScroll, triggeredEnd: false, reachedOne: true };
    }
  }
  return { t, lastScroll, timedOut: true };
}

console.log("curveLength", curveLength);
console.log("Instant full scroll (friction=3, open air):", simulate(1, 3));
console.log("Instant full scroll near text (friction=0.1):", simulate(1, 0.1));
