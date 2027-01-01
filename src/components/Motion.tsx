"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { enhance, onPage } from "@/motion/enhance";

/** Starts the small behaviours once, and refreshes them after every page change. */
export function Motion() {
  const path = usePathname();
  useEffect(enhance, []);
  useEffect(onPage, [path]);
  return null;
}
