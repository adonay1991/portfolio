"use client";

import { useEffect } from "react";
import { useLab } from "./LabProvider";

/** Al abrir una ficha, la escena pasa al objeto de ese proyecto. */
export function ActivateProject({ index }: { index: number }) {
  const { setActive } = useLab();
  useEffect(() => {
    setActive(index);
    scrollTo({ top: 0 });
  }, [index, setActive]);
  return null;
}
