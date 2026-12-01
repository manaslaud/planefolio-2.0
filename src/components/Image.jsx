import React from "react";
import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { usePlay } from "../contexts/Play";

const ImageWithPosition = ({ imagePath, position, link, sceneOpacity }) => {
  const texture = useTexture(imagePath);
  const frameMat = useRef();
  const imageMat = useRef();

  // Fade out with the rest of the scene when the flight ends
  const { end } = usePlay();
  useFrame(() => {
    if (!sceneOpacity) return;
    const opacity = end ? sceneOpacity.current : 1;
    frameMat.current.opacity = opacity;
    imageMat.current.opacity = opacity;
  });

  return (
    <group position={position}>
      {/* ink signage frame behind the picture */}
      <mesh position-z={-0.01} scale={[4.16, 2.16, 1]}>
        <planeBufferGeometry args={[1, 1]} />
        <meshBasicMaterial ref={frameMat} transparent color="#111111" />
      </mesh>
      <mesh
        scale={[4, 2, 2]}
        onClick={(e) => {
          window.open(link);
        }}
      >
        <planeBufferGeometry args={[1, 1]} />
        <meshBasicMaterial ref={imageMat} transparent map={texture} />
      </mesh>
    </group>
  );
};

export default ImageWithPosition;
