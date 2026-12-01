import { Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { usePlay } from "../contexts/Play";
import { fadeOnBeforeCompileFlat } from "../utils/fadeMaterial";

// Same ink as the pages (DESIGN.md)
const INK = "#111111";
const INK_2 = "#474747";

export const TextSection = ({ title, subtitle, sceneOpacity, ...props }) => {
  const titleMat = useRef();
  const subtitleMat = useRef();

  // Fade out with the rest of the scene when the flight ends
  const { end } = usePlay();
  useFrame(() => {
    if (!sceneOpacity) return;
    const opacity = end ? sceneOpacity.current : 1;
    if (titleMat.current) titleMat.current.opacity = opacity;
    if (subtitleMat.current) subtitleMat.current.opacity = opacity;
  });

  return (
    <group {...props}>
      {!!title && (
        <Text
          color={INK}
          anchorX={"left"}
          anchorY="bottom"
          fontSize={0.5}
          maxWidth={2.8}
          lineHeight={1}
          letterSpacing={-0.03}
          font={"./fonts/Overpass-ExtraBold.ttf"}
        >
          {title}
          <meshStandardMaterial
            ref={titleMat}
            transparent
            color={INK}
            onBeforeCompile={fadeOnBeforeCompileFlat}
          />
        </Text>
      )}

      <Text
        color={INK_2}
        anchorX={"left"}
        anchorY="top"
        fontSize={0.2}
        maxWidth={3.5}
        lineHeight={1.4}
        position-y={-0.08}
        font={"./fonts/Overpass-Regular.ttf"}
      >
        {subtitle}
        <meshStandardMaterial
          ref={subtitleMat}
          transparent
          color={INK_2}
          onBeforeCompile={fadeOnBeforeCompileFlat}
        />
      </Text>
    </group>
  );
};
