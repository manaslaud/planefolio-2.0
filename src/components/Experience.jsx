import { Float, PerspectiveCamera, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { gsap } from "gsap";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Euler, Group, Vector3 } from "three";
import { usePlay } from "../contexts/Play";
import { fadeOnBeforeCompile } from "../utils/fadeMaterial";
import { Airplane } from "./Airplane";
import { Background } from "./Background";
import { Cloud } from "./Cloud";
import Image from "./Image";
import { TextSection } from "./TextSection";

const LINE_NB_POINTS = 1000;
const CURVE_DISTANCE = 250;
const CURVE_AHEAD_CAMERA = 0.008;
const CURVE_AHEAD_AIRPLANE = 0.02;
const AIRPLANE_MAX_ANGLE = 35;
const FRICTION_DISTANCE = 100;
const OPEN_AIR_FRICTION = 3;
// Aggressive scrolling cruises here instead of speeding up with the scroll gap.
const AIRPLANE_MAX_SPEED = 260;
// How hard the plane chases the scroll target (per second, relative to gap).
const AIRPLANE_CATCHUP_GAIN = 7;
// Tight bends slow the cruise so the camera does not whip through the turn.
const AIRPLANE_MAX_YAW_RATE = 7;
// Shorter lookahead so the plane only brakes right before a bend, not long before it.
const CURVE_LOOKAHEAD_DISTANCE = 60;
// Slowest speed factor near a text section (fraction of open-air speed).
const MIN_TEXT_FRICTION = 0.25;
const CURVATURE_SAMPLES = 5;
// Plane progress (0-1 along the curve) at which the end screen is triggered.
const END_PROGRESS = 0.995;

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

export const Experience = () => {
  const curvePoints = useMemo(
    () => [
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
      new THREE.Vector3(0, 0, -10 * CURVE_DISTANCE),
      new THREE.Vector3(0, 0, -11 * CURVE_DISTANCE),
    ],
    []
  );

  const sceneOpacity = useRef(0);
  const lineMaterialRef = useRef();

  const curve = useMemo(() => {
    const nextCurve = new THREE.CatmullRomCurve3(
      curvePoints,
      false,
      "catmullrom",
      0.5
    );
    // Cache arc length so scroll progress maps to distance, not control points.
    nextCurve.arcLengthDivisions = 2000;
    nextCurve.getLengths(2000);
    return nextCurve;
  }, [curvePoints]);

  const textSections = useMemo(() => {
    return [
      {
        cameraRailDist: 1.5,
        position: new Vector3(
          curvePoints[2].x + 2,
          curvePoints[2].y,
          curvePoints[2].z
        ),
        title: "About me",
        subtitle: `I'm Manas, a full-stack software engineer building backend services, data pipelines, and the apps on top of them.`,
      },
      {
        cameraRailDist: -1,
        position: new Vector3(
          curvePoints[3].x - 3,
          curvePoints[3].y,
          curvePoints[3].z
        ),
        title: "My work",
        subtitle: `Check out some of my recent work`,
      },
      {
        cameraRailDist: 1.5,
        position: new Vector3(
          curvePoints[4].x + 3.5,
          curvePoints[4].y,
          curvePoints[4].z - 12
        ),
        title: "GraVITas 2023",
        subtitle: `I was one of the lead frontend devs for building the frontend for VIT Vellore's infamous techfest for the year 2023`,
      },
      {
        cameraRailDist: 1.5,
        position: new Vector3(
          curvePoints[5].x + 3.5,
          curvePoints[5].y,
          curvePoints[5].z - 12
        ),
        title: "MessIT",
        subtitle: `A Progressive Web App used daily by 10,000+ VIT students to check dynamic mess menus, built with Next.js at VinnovateIT`,
      },
      {
        cameraRailDist: 1.5,
        position: new Vector3(
          curvePoints[6].x + 3.5,
          curvePoints[6].y,
          curvePoints[6].z - 12
        ),
        title: "Shared Space",
        subtitle: `A private space for two to share notes, journals, reminders and a calendar. Installable as a PWA with offline sync and web push`,
      },
      {
        cameraRailDist: 1.5,
        position: new Vector3(
          curvePoints[7].x + 3.5,
          curvePoints[7].y,
          curvePoints[7].z - 12
        ),
        title: "TS Blockchain",
        subtitle: `A Proof-of-Work blockchain built from scratch in TypeScript, powering DID-based auth across Dockerised nodes synced via Redis Pub/Sub`,
      },
    ];
  }, []);

  // const images = useMemo(()=>{
  //   return [
  //     {
  //       imagePath:'/images/wawa.svg',
  //       position:
  //        [ curvePoints[1].x ,
  //         curvePoints[1].y,
  //         curvePoints[1].z
  //        ]
  //     }

  //   ]
  // })

  const clouds = useMemo(
    () => [
      // STARTING
      {
        position: new Vector3(-3.5, -3.2, -7),
      },
      {
        position: new Vector3(3.5, -4, -10),
      },
      {
        scale: new Vector3(4, 4, 4),
        position: new Vector3(-18, 0.2, -68),
        rotation: new Euler(-Math.PI / 5, Math.PI / 6, 0),
      },
      {
        scale: new Vector3(2.5, 2.5, 2.5),
        position: new Vector3(10, -1.2, -52),
      },
      // FIRST POINT
      {
        scale: new Vector3(4, 4, 4),
        position: new Vector3(
          curvePoints[1].x + 10,
          curvePoints[1].y - 4,
          curvePoints[1].z + 64
        ),
      },
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[1].x - 20,
          curvePoints[1].y + 4,
          curvePoints[1].z + 28
        ),
        rotation: new Euler(0, Math.PI / 7, 0),
      },
      {
        rotation: new Euler(0, Math.PI / 7, Math.PI / 5),
        scale: new Vector3(5, 5, 5),
        position: new Vector3(
          curvePoints[1].x - 13,
          curvePoints[1].y + 4,
          curvePoints[1].z - 62
        ),
      },
      {
        rotation: new Euler(Math.PI / 2, Math.PI / 2, Math.PI / 3),
        scale: new Vector3(5, 5, 5),
        position: new Vector3(
          curvePoints[1].x + 54,
          curvePoints[1].y + 2,
          curvePoints[1].z - 82
        ),
      },
      {
        scale: new Vector3(5, 5, 5),
        position: new Vector3(
          curvePoints[1].x + 8,
          curvePoints[1].y - 14,
          curvePoints[1].z - 22
        ),
      },
      // SECOND POINT
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[2].x + 6,
          curvePoints[2].y - 7,
          curvePoints[2].z + 50
        ),
      },
      {
        scale: new Vector3(2, 2, 2),
        position: new Vector3(
          curvePoints[2].x - 2,
          curvePoints[2].y + 4,
          curvePoints[2].z - 26
        ),
      },
      {
        scale: new Vector3(4, 4, 4),
        position: new Vector3(
          curvePoints[2].x + 12,
          curvePoints[2].y + 1,
          curvePoints[2].z - 86
        ),
        rotation: new Euler(Math.PI / 4, 0, Math.PI / 3),
      },
      // THIRD POINT
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[3].x + 3,
          curvePoints[3].y - 10,
          curvePoints[3].z + 50
        ),
      },
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[3].x - 10,
          curvePoints[3].y,
          curvePoints[3].z + 30
        ),
        rotation: new Euler(Math.PI / 4, 0, Math.PI / 5),
      },
      {
        scale: new Vector3(4, 4, 4),
        position: new Vector3(
          curvePoints[3].x - 20,
          curvePoints[3].y - 5,
          curvePoints[3].z - 8
        ),
        rotation: new Euler(Math.PI, 0, Math.PI / 5),
      },
      {
        scale: new Vector3(5, 5, 5),
        position: new Vector3(
          curvePoints[3].x + 0,
          curvePoints[3].y - 5,
          curvePoints[3].z - 98
        ),
        rotation: new Euler(0, Math.PI / 3, 0),
      },
      // FOURTH POINT
      {
        scale: new Vector3(2, 2, 2),
        position: new Vector3(
          curvePoints[4].x + 3,
          curvePoints[4].y - 10,
          curvePoints[4].z + 2
        ),
      },
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[4].x + 24,
          curvePoints[4].y - 6,
          curvePoints[4].z - 42
        ),
        rotation: new Euler(Math.PI / 4, 0, Math.PI / 5),
      },
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[4].x - 4,
          curvePoints[4].y + 9,
          curvePoints[4].z - 62
        ),
        rotation: new Euler(Math.PI / 3, 0, Math.PI / 3),
      },
      // FINAL
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[11].x + 12,
          curvePoints[11].y - 5,
          curvePoints[11].z + 60
        ),
        rotation: new Euler(-Math.PI / 4, -Math.PI / 6, 0),
      },
      {
        scale: new Vector3(3, 3, 3),
        position: new Vector3(
          curvePoints[11].x - 12,
          curvePoints[11].y + 5,
          curvePoints[11].z + 120
        ),
        rotation: new Euler(Math.PI / 4, Math.PI / 6, 0),
      },
    ],
    []
  );

  const shape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.12);
    shape.lineTo(0, 0.12);

    return shape;
  }, [curve]);

  const cameraGroup = useRef();
  const cameraRail = useRef();
  const camera = useRef();
  const scroll = useScroll();
  const lastScroll = useRef(0);
  const flightSpeed = useRef(0);

  const { play, setHasScroll, end, setEnd } = usePlay();

  useFrame((_state, delta) => {
    if (window.innerWidth > window.innerHeight) {
      // LANDSCAPE
      camera.current.fov = 30;
      camera.current.position.z = 5;
    } else {
      // PORTRAIT
      camera.current.fov = 100;
      camera.current.position.z = 1.7;
    }

    if (lastScroll.current <= 0 && scroll.offset > 0) {
      setHasScroll(true);
    }

    if (play && !end && sceneOpacity.current < 1) {
      sceneOpacity.current = THREE.MathUtils.lerp(
        sceneOpacity.current,
        1,
        delta * 0.1
      );
    }

    if (end && sceneOpacity.current > 0) {
      sceneOpacity.current = THREE.MathUtils.lerp(
        sceneOpacity.current,
        0,
        delta
      );
    }

    lineMaterialRef.current.opacity = sceneOpacity.current;

    if (end) {
      return;
    }

    const scrollOffset = Math.max(0, scroll.offset);

    let friction = OPEN_AIR_FRICTION;
    let resetCameraRail = true;
    // LOOK TO CLOSE TEXT SECTIONS
    textSections.forEach((textSection) => {
      const distance = textSection.position.distanceTo(
        cameraGroup.current.position
      );

      if (distance < FRICTION_DISTANCE) {
        friction = Math.min(
          friction,
          Math.max(distance / FRICTION_DISTANCE, MIN_TEXT_FRICTION) *
            OPEN_AIR_FRICTION
        );
        const targetCameraRailPosition = new Vector3(
          (1 - distance / FRICTION_DISTANCE) * textSection.cameraRailDist,
          0,
          0
        );
        cameraRail.current.position.lerp(
          targetCameraRailPosition,
          Math.min(delta * 3, 1)
        );
        resetCameraRail = false;
      }
    });
    if (resetCameraRail) {
      const targetCameraRailPosition = new Vector3(0, 0, 0);
      cameraRail.current.position.lerp(
        targetCameraRailPosition,
        Math.min(delta * 3, 1)
      );
    }

    // Chase the scroll target at a capped world speed. The old lerp sped up
    // in proportion to the gap, so a hard flick cut across bends.
    const dt = Math.min(delta, 0.05);
    const curveLength = curve.getLength();
    const offsetError = scrollOffset - lastScroll.current;
    const direction = Math.sign(offsetError);
    const frictionScale = friction / OPEN_AIR_FRICTION;
    // Higher gain = the plane closes the gap to the scroll target faster
    // (less of a long, floaty tail at the end of each scroll).
    const proportionalSpeed =
      Math.abs(offsetError) *
      AIRPLANE_CATCHUP_GAIN *
      frictionScale *
      curveLength;
    let targetSpeed =
      direction *
      Math.min(proportionalSpeed, AIRPLANE_MAX_SPEED * frictionScale);

    if (direction !== 0) {
      const curvature = upcomingCurvature(
        curve,
        curveLength,
        lastScroll.current,
        direction
      );
      if (curvature > 1e-4) {
        const yawLimited = AIRPLANE_MAX_YAW_RATE / curvature;
        targetSpeed = direction * Math.min(Math.abs(targetSpeed), yawLimited);
      }
    }

    // Reversing: drop the old momentum instead of slowly braking through zero,
    // otherwise the plane keeps drifting forward before it starts flying back.
    const reversing =
      direction !== 0 &&
      flightSpeed.current !== 0 &&
      Math.sign(flightSpeed.current) !== direction;
    if (reversing) {
      flightSpeed.current = 0;
    }

    const braking = Math.abs(targetSpeed) < Math.abs(flightSpeed.current);
    const response = braking ? 14 : 20;
    flightSpeed.current +=
      (targetSpeed - flightSpeed.current) * (1 - Math.exp(-response * dt));

    let stepWorld = flightSpeed.current * dt;
    const remainingWorld = offsetError * curveLength;
    if (Math.abs(stepWorld) > Math.abs(remainingWorld)) {
      stepWorld = remainingWorld;
      flightSpeed.current = 0;
    }

    const lerpedScrollOffset = THREE.MathUtils.clamp(
      lastScroll.current + stepWorld / curveLength,
      0,
      1
    );

    lastScroll.current = lerpedScrollOffset;
    tl.current.seek(lerpedScrollOffset * tl.current.duration());

    if (typeof window !== "undefined") {
      window.__flight = {
        speed: flightSpeed.current,
        offset: lerpedScrollOffset,
        x: cameraGroup.current?.position.x ?? 0,
        z: cameraGroup.current?.position.z ?? 0,
      };
    }

    const curPoint = curve.getPointAt(lerpedScrollOffset);

    // Follow the curve points
    cameraGroup.current.position.lerp(curPoint, delta * 24);

    // Make the group look ahead on the curve

    const lookAtPoint = curve.getPointAt(
      Math.min(lerpedScrollOffset + CURVE_AHEAD_CAMERA, 1)
    );

    const currentLookAt = cameraGroup.current.getWorldDirection(
      new THREE.Vector3()
    );
    const targetLookAt = new THREE.Vector3()
      .subVectors(curPoint, lookAtPoint)
      .normalize();

    const lookAt = currentLookAt.lerp(targetLookAt, delta * 24);
    cameraGroup.current.lookAt(
      cameraGroup.current.position.clone().add(lookAt)
    );

    // Airplane rotation

    const tangent = curve.getTangentAt(
      Math.min(lerpedScrollOffset + CURVE_AHEAD_AIRPLANE, 1)
    );

    const nonLerpLookAt = new Group();
    nonLerpLookAt.position.copy(curPoint);
    nonLerpLookAt.lookAt(nonLerpLookAt.position.clone().add(targetLookAt));

    tangent.applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      -nonLerpLookAt.rotation.y
    );

    let angle = Math.atan2(-tangent.z, tangent.x);
    angle = -Math.PI / 2 + angle;

    let angleDegrees = (angle * 180) / Math.PI;
    angleDegrees *= 2.4; // stronger angle

    // LIMIT PLANE ANGLE
    if (angleDegrees < 0) {
      angleDegrees = Math.max(angleDegrees, -AIRPLANE_MAX_ANGLE);
    }
    if (angleDegrees > 0) {
      angleDegrees = Math.min(angleDegrees, AIRPLANE_MAX_ANGLE);
    }

    // SET BACK ANGLE
    angle = (angleDegrees * Math.PI) / 180;

    const targetAirplaneQuaternion = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(
        airplane.current.rotation.x,
        airplane.current.rotation.y,
        angle
      )
    );
    airplane.current.quaternion.slerp(
      targetAirplaneQuaternion,
      Math.min(delta * 6, 1)
    );

    // Drive the custom progress bar from the plane's actual (smoothed) progress.
    document.documentElement.style.setProperty(
      "--flight-progress",
      lerpedScrollOffset.toFixed(4)
    );

    // End only when the plane itself reaches the end of the curve.
    if (lerpedScrollOffset >= END_PROGRESS && !end) {
      setEnd(true);
    }
  });

  const airplane = useRef();

  const tl = useRef();
  const backgroundColors = useRef({
    // Sky walks the page lines: Work blue, About amber, Projects red, Blog ink
    colorA: "#5d9cf5",
    colorB: "#d6e7fd",
  });

  const planeInTl = useRef();
  const planeOutTl = useRef();

  useLayoutEffect(() => {
    tl.current = gsap.timeline();

    tl.current.to(backgroundColors.current, {
      duration: 1,
      colorA: "#ffc72c",
      colorB: "#fff0c2",
    });
    tl.current.to(backgroundColors.current, {
      duration: 1,
      colorA: "#ef5a76",
      colorB: "#fde0e6",
    });
    tl.current.to(backgroundColors.current, {
      duration: 1,
      colorA: "#7a7a7a",
      colorB: "#e6e6e6",
    });

    tl.current.pause();

    planeInTl.current = gsap.timeline();
    planeInTl.current.pause();
    planeInTl.current.from(airplane.current.position, {
      duration: 3,
      z: 5,
      y: -2,
    });

    planeOutTl.current = gsap.timeline();
    planeOutTl.current.pause();

    planeOutTl.current.to(
      airplane.current.position,
      {
        duration: 10,
        z: -250,
        y: 10,
      },
      0
    );
    planeOutTl.current.to(
      cameraRail.current.position,
      {
        duration: 8,
        y: 12,
      },
      0
    );
    planeOutTl.current.to(airplane.current.position, {
      duration: 1,
      z: -1000,
    });
  }, []);

  useEffect(() => {
    if (play) {
      planeInTl.current.play();
    }
  }, [play]);

  // Fly the plane out whenever the journey ends (reached by flight or skipped).
  useEffect(() => {
    if (end) {
      planeOutTl.current?.play();
    }
  }, [end]);

  return useMemo(
    () => (
      <>
        <directionalLight position={[0, 3, 1]} intensity={0.1} />
        {/* <OrbitControls /> */}
        <group ref={cameraGroup}>
          <Background backgroundColors={backgroundColors} />
          <group ref={cameraRail}>
            <PerspectiveCamera
              ref={camera}
              position={[0, 0, 5]}
              fov={30}
              makeDefault
            />
          </group>
          <group ref={airplane}>
            <Float floatIntensity={1} speed={1.5} rotationIntensity={0.5}>
              <Airplane
                rotation-y={Math.PI / 2}
                scale={[0.2, 0.2, 0.2]}
                position-y={0.1}
              />
            </Float>
          </group>
        </group>
        {/* TEXT */}
        {textSections.map((textSection, index) => (
          <TextSection
            {...textSection}
            sceneOpacity={sceneOpacity}
            key={index}
          />
        ))}
        {/*only change x here for images*/}
        <Image
          sceneOpacity={sceneOpacity}
          imagePath="/images/about.jpg"
          position={[curvePoints[2].x - 3, curvePoints[2].y, curvePoints[2].z]}
          link="https://www.linkedin.com/in/manas-laud-5183a5254/"
        />

        <Image
          sceneOpacity={sceneOpacity}
          imagePath="/images/gravitas.jpg"
          position={[curvePoints[4].x - 3, curvePoints[4].y, curvePoints[4].z]}
          link="https://gravitas.vit.ac.in/"
        />
        <Image
          sceneOpacity={sceneOpacity}
          imagePath="/images/messit.jpg"
          position={[curvePoints[5].x - 3, curvePoints[5].y, curvePoints[5].z]}
          link="https://messit.vinnovateit.com/"
        />
        <Image
          sceneOpacity={sceneOpacity}
          imagePath="/images/sharedspace.jpg"
          position={[curvePoints[6].x - 3, curvePoints[6].y, curvePoints[6].z]}
          link="https://sharing-ashy.vercel.app/"
        />
        <Image
          sceneOpacity={sceneOpacity}
          imagePath="/images/ts-blockchain.jpg"
          position={[curvePoints[7].x - 3, curvePoints[7].y, curvePoints[7].z]}
          link="https://github.com/manaslaud/typescript-blockchain"
        />
        <group position-y={-2}>
          <mesh>
            <extrudeGeometry
              args={[
                shape,
                {
                  steps: LINE_NB_POINTS,
                  bevelEnabled: false,
                  extrudePath: curve,
                },
              ]}
            />
            <meshStandardMaterial
              color={"#0d75f8"}
              emissive={"#0d75f8"}
              emissiveIntensity={0.85}
              toneMapped={false}
              ref={lineMaterialRef}
              transparent
              envMapIntensity={0}
              onBeforeCompile={fadeOnBeforeCompile}
            />
          </mesh>
        </group>

        {/* CLOUDS */}
        {clouds.map((cloud, index) => (
          <Cloud sceneOpacity={sceneOpacity} {...cloud} key={index} />
        ))}
      </>
    ),
    []
  );
};
