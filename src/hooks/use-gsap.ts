"use client";

import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";

registerGsapPlugins();
gsap.registerPlugin(useGSAP);

// useGSAP scopes selectors and reverts animations/ScrollTriggers on teardown.
export { useGSAP };
