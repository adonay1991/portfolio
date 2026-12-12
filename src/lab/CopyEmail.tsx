"use client";

import { useState } from "react";
import { person, ui } from "@/content/site";
import { useLab } from "./LabProvider";

export function CopyEmail() {
  const { lang } = useLab();
  const t = ui[lang];
  const [copied, setCopied] = useState<"idle" | "ok" | "error">("idle");
  return (
    <div>
      <a href={`mailto:${person.email}`} className="display block text-[clamp(1.15rem,1.7vw,1.6rem)] tracking-[-0.01em] break-all text-ink underline decoration-1 underline-offset-6 hover:text-accent">
        {person.email}
      </a>
      <button
        type="button"
        className="readout mt-2 cursor-pointer text-mute hover:text-ink"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(person.email);
            setCopied("ok");
          } catch {
            setCopied("error");
          }
          setTimeout(() => setCopied("idle"), 1800);
        }}
      >
        <span aria-live="polite">
          {copied === "ok" ? `${t.copied} ✓` : copied === "error" ? t.copyFailed : `${t.copy} ⧉`}
        </span>
      </button>
    </div>
  );
}
