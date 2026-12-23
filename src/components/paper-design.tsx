"use client";

import {
  MeshGradient,
  MeshGradientProps,
  DotOrbit,
  DotOrbitParams,
  PulsingBorderProps,
  PulsingBorder,
  pulsingBorderPresets,
  Dithering,
} from "@paper-design/shaders-react";
export function PaperDithering() {
  return (
    <Dithering
      colorBack="#001529"
      colorFront="#0077b8"
      speed={0.35}
      type="2x2"
      shape="warp"
      scale={1}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 0,
        width: "100%",
        height: "100%",
      }}
    />
  );
}
export function PaperMeshGradient() {
  return (
    <MeshGradient
      colors={[
        "#012A4A",
        "#012A4A",
        "#013A63",
        "#014F86",
        "#0077B6",
        "#ffb703DD",
      ]}
      swirl={0.6}
      distortion={1}
      speed={0.3}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 0,
        width: "100%",
        height: "100%",
      }}
    />
  );
}
export function DotOrbitComponent({ ...props }: DotOrbitParams) {
  return <DotOrbit {...props} />;
}
export function PulsingBorderComponent({ ...props }: PulsingBorderProps) {
  return <PulsingBorder {...props} />;
}
{
  /* <DotOrbitComponent
    colors={['#d2822d', '#0c3b7e', '#b31a57', '#37a066']}
    colorBack={'#000000'}
    scale={0.3}
    style={{ width: 200, height: 200 }}
/> */
}
