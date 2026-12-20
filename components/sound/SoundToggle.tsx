"use client";

import { cn } from "@/lib/cn";
import { toggleSound, useSound } from "@/lib/sound";
import { Equalizer } from "./Equalizer";

/** "( Sound )" switch. Off by default; remembered between visits. */
export function SoundToggle({ className }: { className?: string }) {
  const { enabled, running } = useSound();
  return (
    <button
      type="button"
      data-sound-toggle
      onClick={toggleSound}
      aria-pressed={enabled}
      aria-label="Sound"
      data-cursor={enabled ? "Mute" : "Listen"}
      className={cn(
        "group inline-flex items-center gap-2 text-xs tracking-[0.04em] transition-colors duration-500",
        enabled ? "text-paper" : "text-paper/70 hover:text-paper",
        className,
      )}
    >
      <Equalizer on={enabled && running} />
      <span>
        <span aria-hidden className="font-extralight">
          (
        </span>{" "}
        Sound {enabled ? "on" : "off"}{" "}
        <span aria-hidden className="font-extralight">
          )
        </span>
      </span>
    </button>
  );
}
