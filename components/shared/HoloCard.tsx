"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HoloCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  glowColor?: string;
}

export function HoloCard({ children, className, delay = 0, glowColor = "rgba(101, 37, 224, 0.4)", ...props }: HoloCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={cn(
        "relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md overflow-hidden p-6 shadow-xl transform-gpu will-change-transform",
        className
      )}
      style={{
        boxShadow: `0 0 15px ${glowColor}, inset 0 0 5px rgba(255, 255, 255, 0.05)`,
      }}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
