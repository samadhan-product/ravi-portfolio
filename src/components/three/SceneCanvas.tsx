"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Suspense } from "react";
import { useInView } from "@/lib/hooks";

type Props = Omit<CanvasProps, "frameloop"> & { label: string };

// Mount lazily near the viewport and stop rendering when scrolled away, so several scenes can coexist on one page.
export function SceneCanvas({ label, className, children, ...rest }: Props) {
  const [mountRef, near] = useInView<HTMLDivElement>("400px", true);
  const [visRef, visible] = useInView<HTMLDivElement>("0px");

  return (
    <div ref={mountRef} className={className} role="img" aria-label={label}>
      <div ref={visRef} className="h-full w-full">
        {near && (
          <Canvas
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            frameloop={visible ? "always" : "never"}
            {...rest}
          >
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        )}
      </div>
    </div>
  );
}
