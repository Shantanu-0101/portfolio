import { useEffect, useRef, type ReactNode } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { SensoryUIProvider, useSensoryUI } from "./sensory-ui/config/provider";
import type { SoundRole } from "./sensory-ui/config/sound-roles";

// Click sounds via sensory-ui (https://www.sensory-ui.com), synthesized with
// the Web Audio API: no audio files. Every link and button plays a tap; add
// data-sound="<role>" to an element to give it a different cue.

const STORAGE_KEY = "sound";

function ClickSounds() {
  const { playSound } = useSensoryUI();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as Element | null)?.closest<HTMLElement>(
        "a, button, [role='button'], [data-sound]",
      );
      if (!el || el.hasAttribute("disabled")) return;
      if (el.dataset.sound === "none") return;
      void playSound((el.dataset.sound as SoundRole) ?? "interaction.tap");
    }
    // Capture phase, so it still plays when a handler stops propagation.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [playSound]);

  return null;
}

// Restores the visitor's mute choice from the last visit.
function RememberMute() {
  const { muted, setMuted } = useSensoryUI();

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "off") setMuted(true);
    } catch {}
  }, [setMuted]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, muted ? "off" : "on");
    } catch {}
  }, [muted]);

  return null;
}

export function SoundProvider({ children }: { children: ReactNode }) {
  return (
    <SensoryUIProvider config={{ theme: "crisp", volume: 0.4 }}>
      <ClickSounds />
      <RememberMute />
      {children}
    </SensoryUIProvider>
  );
}

export function SoundToggle() {
  const { muted, setMuted, playSound, reducedMotion } = useSensoryUI();
  const toggled = useRef(false);

  // Unmuting confirms with a sound once playback is allowed again; muting stays silent.
  useEffect(() => {
    if (!toggled.current) return;
    toggled.current = false;
    if (!muted) void playSound("interaction.toggle");
  }, [muted, playSound]);

  // Sounds are off for visitors who prefer reduced motion; no toggle needed.
  if (reducedMotion) return null;

  return (
    <button
      type="button"
      onClick={() => {
        toggled.current = true;
        setMuted(!muted);
      }}
      aria-label={muted ? "Turn sounds on" : "Turn sounds off"}
      aria-pressed={!muted}
      data-sound="none"
      className="grid size-6 place-items-center rounded-full min-[400px]:size-7 text-muted-foreground transition-colors hover:text-foreground"
    >
      {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
    </button>
  );
}
