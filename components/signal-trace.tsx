"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

export type SignalVariant = "default" | "audio" | "vision" | "ecg" | "web";

// Each variant encodes the "signal" behind a section of the site:
// default -> a generic continuous signal (hero)
// audio   -> EchoSync's vocal waveform
// ecg     -> the heartbeat trace from the federated-learning project
// vision  -> a stepped/segmented signal, echoing instance segmentation
// web     -> a clean digital/square wave for the classic web stack project
const paths: Record<SignalVariant, string> = {
  default:
    "M0,60 C50,15 100,105 150,60 C200,15 250,105 300,60 C350,15 400,105 450,60 C500,15 550,105 600,60 C650,15 700,105 750,60 C800,15 850,105 900,60 C950,15 1000,105 1050,60 C1100,15 1150,105 1200,60",
  audio:
    "M0,60 L20,52 L40,75 L60,40 L80,85 L100,55 L120,30 L140,90 L160,48 L180,68 L200,58 L220,35 L240,95 L260,50 L280,72 L300,42 L320,80 L340,60 L360,30 L380,92 L400,55 L420,68 L440,45 L460,82 L480,58 L500,38 L520,90 L540,52 L560,70 L580,60 L600,32 L620,88 L640,50 L660,74 L680,44 L700,84 L720,58 L740,36 L760,92 L780,54 L800,68 L820,46 L840,80 L860,60 L880,30 L900,90 L920,52 L940,72 L960,42 L980,86 L1000,58 L1020,36 L1040,92 L1060,54 L1080,70 L1100,46 L1120,82 L1140,60 L1160,38 L1180,88 L1200,60",
  ecg: "M0,60 L80,60 L95,60 L102,20 L110,100 L118,40 L126,60 L300,60 L380,60 L395,60 L402,20 L410,100 L418,40 L426,60 L600,60 L680,60 L695,60 L702,20 L710,100 L718,40 L726,60 L900,60 L980,60 L995,60 L1002,20 L1010,100 L1018,40 L1026,60 L1200,60",
  vision:
    "M0,75 L150,75 L150,40 L300,40 L300,90 L450,90 L450,55 L600,55 L600,30 L750,30 L750,80 L900,80 L900,45 L1050,45 L1050,70 L1200,70",
  web: "M0,80 L0,40 L150,40 L150,80 L300,80 L300,40 L450,40 L450,80 L600,80 L600,40 L750,40 L750,80 L900,80 L900,40 L1050,40 L1050,80 L1200,80",
};

export function SignalTrace({
  variant = "default",
  className,
  animate = true,
}: {
  variant?: SignalVariant;
  className?: string;
  animate?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className={cn("h-auto w-full overflow-visible", className)}
      aria-hidden="true"
    >
      <motion.path
        d={paths[variant]}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : undefined}
        whileInView={animate ? { pathLength: 1, opacity: 1 } : undefined}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
    </svg>
  );
}
