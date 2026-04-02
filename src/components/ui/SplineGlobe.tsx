"use client";

import Script from "next/script";

/* Cast to any — spline-viewer is a custom web component not in React's type defs */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SplineViewer = "spline-viewer" as any;

export function SplineGlobe() {
  return (
    <>
      <Script
        type="module"
        src="https://unpkg.com/@splinetool/viewer@1.12.73/build/spline-viewer.js"
        strategy="lazyOnload"
      />
      <SplineViewer
        url="https://prod.spline.design/g1vZ2c0CnvKsLD3Z/scene.splinecode"
        loading-anim-type="none"
        style={{ width: "100%", height: "100%" }}
      />
    </>
  );
}
